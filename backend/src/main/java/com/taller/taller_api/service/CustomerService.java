package com.taller.taller_api.service;

import com.taller.taller_api.dto.CustomerDTO;
import com.taller.taller_api.mapper.CustomerMapper;
import com.taller.taller_api.model.Customer;
import com.taller.taller_api.repository.CustomerRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final CustomerMapper customerMapper;

    public CustomerService(CustomerRepository customerRepository, CustomerMapper customerMapper) {
        this.customerRepository = customerRepository;
        this.customerMapper = customerMapper;
    }

    public List<CustomerDTO> findAll() {
        return customerRepository.findAll()
                .stream()
                .map(customerMapper::toDto)
                .collect(Collectors.toList());
    }

    public CustomerDTO findById(Long id) {
        return customerRepository.findById(id)
                .map(customerMapper::toDto)
                .orElse(null);
    }

    public CustomerDTO save(CustomerDTO customerDTO) {
        Customer customer = customerMapper.toEntity(customerDTO);
        Customer saved = customerRepository.save(customer);
        return customerMapper.toDto(saved);
    }

    public CustomerDTO update(Long id, CustomerDTO customerDTO) {
        customerDTO.setId(id);
        Customer customer = customerMapper.toEntity(customerDTO);
        Customer updated = customerRepository.save(customer);
        return customerMapper.toDto(updated);
    }

    public void deleteById(Long id) {
        customerRepository.deleteById(id);
    }
}