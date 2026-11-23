package com.livraria.demo.repository;

import com.livraria.demo.dto.RelatorioVestibularDTO;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class ProcedureRepository {

    private final JdbcTemplate jdbc;

    public ProcedureRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    // Procedure de LEITURA: devolve um relatorio (vestibular + total de livros)
    public List<RelatorioVestibularDTO> relatorioLivrosPorVestibular() {
        return jdbc.query(
                "CALL sp_relatorio_livros_por_vestibular()",
                (rs, i) -> new RelatorioVestibularDTO(
                        rs.getLong("id"),
                        rs.getString("nome"),
                        rs.getInt("ano"),
                        rs.getLong("total_livros")));
    }

    // Procedure de MODIFICACAO: atualiza o ano. Devolve quantas linhas mudaram.
    public int atualizarAnoVestibular(Long id, Integer ano) {
        return jdbc.update("CALL sp_atualizar_ano_vestibular(?, ?)", id, ano);
    }
}
