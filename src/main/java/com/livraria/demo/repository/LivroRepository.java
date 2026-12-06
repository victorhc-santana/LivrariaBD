package com.livraria.demo.repository;

import com.livraria.demo.model.Livro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.query.Procedure;
import org.springframework.data.repository.query.Param;

public interface LivroRepository extends JpaRepository<Livro, Long> {

    @Procedure(
            procedureName = "sp_cadastrar_livro",
            outputParameterName = "p_id"
    )
    Long cadastrarPorProcedure(
            @Param("p_titulo") String titulo,
            @Param("p_autor") String autor,
            @Param("p_vestibular_id") Long vestibularId
    );
}