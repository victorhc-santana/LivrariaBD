
package com.livraria.demo.controller;

import com.livraria.demo.dto.LivroDTO;
import com.livraria.demo.dto.LivroRequest;
import com.livraria.demo.model.Livro;
import com.livraria.demo.repository.LivroRepository;
import com.livraria.demo.repository.VestibularRepository;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
public class LivroController {

    private final LivroRepository livros;
    private final VestibularRepository vestibulares;

    public LivroController(LivroRepository livros, VestibularRepository vestibulares) {
        this.livros = livros;
        this.vestibulares = vestibulares;
    }

    @GetMapping("/livros")
    public List<LivroDTO> listarTodos() {
        return livros.findAll().stream().map(LivroDTO::new).toList();
    }

    @GetMapping("/livros/{id}")
    public LivroDTO buscar(@PathVariable Long id) {
        return new LivroDTO(achar(id));
    }

    @PostMapping("/vestibulares/{vestibularId}/livros")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public LivroDTO criar(@PathVariable Long vestibularId, @RequestBody LivroRequest req) {

        if (!vestibulares.existsById(vestibularId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Vestibular nao encontrado"
            );
        }

        Long id = livros.cadastrarPorProcedure(
                req.titulo(),
                req.autor(),
                vestibularId
        );

        return new LivroDTO(achar(id));
    }

    @PutMapping("/livros/{id}")
    public LivroDTO atualizar(@PathVariable Long id, @RequestBody LivroRequest req) {
        Livro l = achar(id);
        l.setTitulo(req.titulo());
        l.setAutor(req.autor());
        return new LivroDTO(livros.save(l));
    }

    @DeleteMapping("/livros/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Transactional
    public void excluir(@PathVariable Long id) {
        Livro l = achar(id);
        // tira da lista do pai: o orphanRemoval apaga do banco
        l.getVestibular().getLivros().remove(l);
    }

    private Livro achar(Long id) {
        return livros.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Livro nao encontrado"));
    }
}
