package net.holosen.app.config;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class CacheEvictScheduler {

    @CacheEvict("apiCache30m")
    @Scheduled(fixedDelay = 108000) //every 30 minutes
    public void evictApiCache30M(){
        System.out.println(LocalDateTime.now().toLocalDate() + " - " +
                LocalDateTime.now().toLocalTime() + " > API 30 Min Cache Evicted");
    }

    @CacheEvict("apiCache15m")
    @Scheduled(fixedDelay = 54000) //every 15 minutes
    public void evictApiCache15M(){
        System.out.println(LocalDateTime.now().toLocalDate() + " - " +
                LocalDateTime.now().toLocalTime() + " > API 15 Min Cache Evicted");
    }
}
