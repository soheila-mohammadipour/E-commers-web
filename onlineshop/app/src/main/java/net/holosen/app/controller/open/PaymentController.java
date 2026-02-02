package net.holosen.app.controller.open;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.transaction.Transactional;
import net.holosen.app.filter.JwtFilter;
import net.holosen.app.model.APIResponse;
import net.holosen.app.model.enums.APIStatus;
import net.holosen.dto.payment.GoToPaymentDto;
import net.holosen.dto.payment.PaymentDto;
import net.holosen.dto.user.UserDto;
import net.holosen.service.payment.PaymentService;
import net.holosen.service.user.UserService;
import net.holosen.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {
    private final PaymentService service;
    private final JwtUtil jwtUtil;
    private final UserService userService;

    @Autowired
    public PaymentController(PaymentService service, JwtUtil jwtUtil, UserService userService) {
        this.service = service;
        this.jwtUtil = jwtUtil;
        this.userService = userService;
    }

    @Transactional
    @PostMapping("goToPayment")
    public APIResponse<String> goToPayment(@RequestBody GoToPaymentDto dto, HttpServletRequest request) {
        try {
            UserDto user = null;
            String token = JwtFilter.extractTokenFromHeader(request);
            if (!token.isEmpty() && jwtUtil.validateToken(token)) {
                String username = jwtUtil.getUsernameFromJWT(token);
                user = userService.readUserByUsername(username);
            }
            return APIResponse.<String>builder()
                    .status(APIStatus.Success)
                    .data(service.goToPayment(dto, user))
                    .build();
        } catch (Exception e) {
            return APIResponse.<String>builder()
                    .status(APIStatus.Error)
                    .message(e.getMessage())
                    .build();
        }
    }

    @GetMapping("gateways")
    public APIResponse<List<PaymentDto>> getAllPaymentGateways() {
        return APIResponse.<List<PaymentDto>>builder()
                .status(APIStatus.Success)
                .data(service.readAllGateways())
                .build();
    }
}
