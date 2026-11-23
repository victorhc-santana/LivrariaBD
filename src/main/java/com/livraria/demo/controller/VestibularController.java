package com.livraria.demo.controller;

import com.livraria.demo.dto.VestibularDTO;
import com.livraria.demo.dto.VestibularRequest;
import com.livraria.demo.model.Vestibular;
import com.livraria.demo.repository.VestibularRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/vestibulares")
public class VestibularController {

    private final VestibularRepository repo;

    public VestibularController(VestibularRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<VestibularDTO> listar() {
        return repo.findAll().stream().map(VestibularDTO::new).toList();
    }

    @GetMapping("/{id}")
    public VestibularDTO buscar(@PathVariable Long id) {
        return new VestibularDTO(achar(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public VestibularDTO criar(@RequestBody VestibularRequest req) {
        return new VestibularDTO(repo.save(new Vestibular(req.nome(), req.ano())));
    }

    @PutMapping("/{id}")
    public VestibularDTO atualizar(@PathVariable Long id, @RequestBody VestibularRequest req) {
        Vestibular v = achar(id);
        v.setNome(req.nome());
        v.setAno(req.ano());
        return new VestibularDTO(repo.save(v));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        repo.delete(achar(id)); // apaga os livros junto (cascade)
    }

    private Vestibular achar(Long id) {
        return repo.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Vestibular nao encontrado"));
    }
}
