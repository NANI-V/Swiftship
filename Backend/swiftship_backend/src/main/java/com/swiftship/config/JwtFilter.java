package com.swiftship.config;

import java.io.IOException;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter {
	
	
	

	@Override
	protected void doFilterInternal(HttpServletRequest request,
	                               HttpServletResponse response,
	                               FilterChain chain)
	        throws ServletException, IOException {
		
		

		
		if (request.getRequestURI().startsWith("/ws")) {
		    chain.doFilter(request, response);
		    return;
		}

	    // ✅ SKIP OPTIONS (CORS preflight)
		if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
		    chain.doFilter(request, response);
		    return;
		
	    }

	    String path = request.getServletPath();

	    // ✅ SKIP AUTH APIs
	    if (path.startsWith("/auth")) {
	        chain.doFilter(request, response);
	        return;
	    }

	    String authHeader = request.getHeader("Authorization");

	    if (authHeader != null && authHeader.startsWith("Bearer ")) {

	        String token = authHeader.substring(7);

	        if (JwtUtil.validateToken(token)) {

	            String email = JwtUtil.extractUsername(token);
	            String role = JwtUtil.extractRole(token);
	            
	            String finalRole = role.startsWith("ROLE_") ? role : "ROLE_" + role;

	            UsernamePasswordAuthenticationToken auth =
	                    new UsernamePasswordAuthenticationToken(
	                            email,
	                            null,
	                            List.of(new SimpleGrantedAuthority(finalRole))
	                    );

	            SecurityContextHolder.getContext().setAuthentication(auth);
	        }
	    }

	    chain.doFilter(request, response);
	}
    
}