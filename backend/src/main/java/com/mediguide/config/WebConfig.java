package com.mediguide.config;

import jakarta.servlet.http.*;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.config.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**").allowedOrigins("http://localhost:8080")
            .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
            .allowedHeaders("Content-Type", "X-MediGuide").allowCredentials(true);
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new Guard(true)).addPathPatterns("/api/admin/**");
        registry.addInterceptor(new Guard(false)).addPathPatterns("/api/auth/**");
    }

    private record Guard(boolean needsAdmin) implements HandlerInterceptor {
        @Override
        public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
            response.setHeader("Cache-Control", "no-store");
            String method = request.getMethod();
            if ("OPTIONS".equals(method)) return true;
            HttpSession session = request.getSession(false);
            if (needsAdmin && (session == null || !Boolean.TRUE.equals(session.getAttribute("admin"))))
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Please sign in again.");
            // Cross-origin forms cannot set this header. CORS blocks untrusted scripts.
            if (!"GET".equals(method) && !"1".equals(request.getHeader("X-MediGuide")))
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Missing request header.");
            return true;
        }
    }
}
