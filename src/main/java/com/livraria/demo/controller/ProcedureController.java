package com.livraria.demo.controller;

import com.livraria.demo.dto.RelatorioVestibularDTO;
import com.livraria.demo.repository.ProcedureRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
public class ProcedureController {

    private final ProcedureRepository procedures;

    public ProcedureController(ProcedureRepository procedures) {
        this.procedures = procedures;
    }

    // Stored procedure de leitura (serve como o "relatorio" do trabalho)
    @GetMapping("/relatorio")
    public List<RelatorioVestibularDTO> relatorio() {
        return procedures.relatorioLivrosPorVestibular();
    }

    // Stored procedure de modificacao
    @PutMapping("/vestibulares/{id}/ano/{ano}")
    public void atualizarAno(@PathVariable Long id, @PathVariable Integer ano) {
        if (procedures.atualizarAnoVestibular(id, ano) == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Vestibular nao encontrado");
        }
    }
}
