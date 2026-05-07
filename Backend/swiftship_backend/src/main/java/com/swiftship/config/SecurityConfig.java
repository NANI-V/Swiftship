package com.swiftship.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    public SecurityConfig(JwtFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http
            .cors(cors -> {})   // ✅ enable CORS
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session ->
            session.sessionCreationPolicy(
                SessionCreationPolicy.STATELESS
            )
        )
            .authorizeHttpRequests(auth -> auth
            	    .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll() // ✅ MUST

            	    .requestMatchers("/auth/**").permitAll()
            	    .requestMatchers("/tracking/**").permitAll()
            	    
            	    .requestMatchers(HttpMethod.DELETE,"/shipment/delete/**").hasRole("ADMIN")
            	    
            	    .requestMatchers("/ws/**").permitAll() 

            	    // 🔐 SPECIFIC FIRST
            	    .requestMatchers("/shipment/my").hasAnyRole("USER", "ADMIN")
            	    .requestMatchers(HttpMethod.POST,"/shipment/create").hasAnyRole("USER", "ADMIN")

            	    
            	    .requestMatchers(HttpMethod.PUT,"/shipment/update").hasRole("ADMIN")
            	    .requestMatchers("/shipment/all").hasRole("ADMIN")

            	    // 🔐 GENERAL LAST
            	    .requestMatchers("/shipment/**").hasAnyRole("USER", "ADMIN")

            	    .anyRequest().authenticated()
            	
            	
            )
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable());

        return http.build();
    }
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}