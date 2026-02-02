package net.holosen.service.base;

import java.util.List;

public interface CreateService<Dto> {
    Dto create(Dto dto) throws Exception;
}
