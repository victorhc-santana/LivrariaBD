package com.livraria.demo.dto;

// Linha do relatorio devolvido pela stored procedure
public record RelatorioVestibularDTO(Long id, String nome, Integer ano, Long totalLivros) {
}
