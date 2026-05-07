package com.swiftship.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.swiftship.entity.User;

public interface UserRepository extends JpaRepository<User,Long>

{
	User findByEmail(String email);

}
