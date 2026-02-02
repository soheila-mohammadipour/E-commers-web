package net.holosen.service.order;

import net.holosen.common.exceptions.NotFoundException;
import net.holosen.common.exceptions.ValidationException;
import net.holosen.dataaccess.entity.order.Invoice;
import net.holosen.dataaccess.entity.order.InvoiceItem;
import net.holosen.dataaccess.entity.product.Product;
import net.holosen.dataaccess.entity.user.User;
import net.holosen.dataaccess.enums.OrderStatus;
import net.holosen.dataaccess.repository.invoice.InvoiceItemRepository;
import net.holosen.dataaccess.repository.invoice.InvoiceRepository;
import net.holosen.dto.file.FileDto;
import net.holosen.dto.invoice.InvoiceDto;
import net.holosen.dto.invoice.InvoiceItemDto;
import net.holosen.dto.product.ProductDto;
import net.holosen.service.base.CreateService;
import net.holosen.service.base.HasValidation;
import net.holosen.service.base.ReadService;
import net.holosen.service.product.ProductService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class InvoiceService implements CreateService<InvoiceDto>, ReadService<InvoiceDto>, HasValidation<InvoiceDto> {
    private final InvoiceRepository repository;
    private final InvoiceItemRepository itemRepository;
    private final ProductService productService;
    private final ModelMapper mapper;

    @Autowired
    public InvoiceService(InvoiceRepository repository,
                          InvoiceItemRepository itemRepository,
                          ProductService productService,
                          ModelMapper mapper) {
        this.repository = repository;
        this.itemRepository = itemRepository;
        this.productService = productService;
        this.mapper = mapper;
    }

    @Override
    public InvoiceDto create(InvoiceDto dto) throws Exception {
        checkValidation(dto);
        Invoice invoice = mapper.map(dto, Invoice.class);
        invoice.setCreateDate(LocalDateTime.now());
        invoice.setPayedDate(null);
        invoice.setStatus(OrderStatus.InProgress);
        long totalAmount = 0L;
        if (invoice.getItems() != null && invoice.getItems().size() > 0) {
            for (InvoiceItem ii : invoice.getItems()) {
                ProductDto product = productService.read(ii.getProduct().getId());
                ii.setPrice(product.getPrice());
                totalAmount += product.getPrice() * ii.getQuantity();
            }
        }
        invoice.setTotalAmount(totalAmount);
        invoice.setUser(User.builder().id(dto.getUser().getId()).build());
        Invoice savedInvoice = repository.save(invoice);

        for (InvoiceItemDto item : dto.getItems()) {
            InvoiceItem iitem = mapper.map(item, InvoiceItem.class);
            iitem.setInvoice(savedInvoice);
            itemRepository.save(iitem);
        }

        return mapper.map(savedInvoice, InvoiceDto.class);
    }

    @Override
    public void checkValidation(InvoiceDto dto) throws ValidationException {
        //todo : impl
    }

    public List<InvoiceDto> readAllByUserId(Long userId) {
        return repository.findAllByUser_Id(userId).stream().map(x -> mapper.map(x, InvoiceDto.class)).toList();
    }

    public InvoiceDto read(Long id) throws NotFoundException {
        Invoice invoice = repository.findById(id).orElseThrow(NotFoundException::new);
        InvoiceDto result = mapper.map(invoice, InvoiceDto.class);
        result.getUser().setFirstname(invoice.getUser().getCustomer().getFirstname());
        result.getUser().setLastname(invoice.getUser().getCustomer().getLastname());
        return result;
    }

    @Override
    public Page<InvoiceDto> readAll(Integer page, Integer size) {
        if (page == null) {
            page = 0;
        }
        if (size == null) {
            size = 10;
        }
        return repository.findAll(
                PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createDate"))
        ).map(x -> mapper.map(x, InvoiceDto.class));
    }

}
