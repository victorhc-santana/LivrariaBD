package com.livraria.demo.dto;

import com.livraria.demo.model.Livro;

public record LivroDTO(Long id, String titulo, String autor) {

    public LivroDTO(Livro l) {
        this(l.getId(), l.getTitulo(), l.getAutor());
    }
}
