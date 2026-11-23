package com.livraria.demo.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter @Setter @NoArgsConstructor
public class Vestibular {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;

    private Integer ano;

    // orphanRemoval: remover o livro da lista tambem apaga ele do banco
    @OneToMany(mappedBy = "vestibular", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("id")
    private List<Livro> livros = new ArrayList<>();

    public Vestibular(String nome, Integer ano) {
        this.nome = nome;
        this.ano = ano;
    }

    public void addLivro(String titulo, String autor) {
        livros.add(new Livro(titulo, autor, this));
    }
}
