-- Stored procedures do trabalho. O separador deste arquivo e $$
-- (se for rodar no MySQL Workbench, use DELIMITER $$ no inicio e DELIMITER ; no fim)

DROP PROCEDURE IF EXISTS sp_relatorio_livros_por_vestibular$$
CREATE PROCEDURE sp_relatorio_livros_por_vestibular()
BEGIN
    SELECT v.id, v.nome, v.ano, COUNT(l.id) AS total_livros
    FROM vestibular v
    LEFT JOIN livro l ON l.vestibular_id = v.id
    GROUP BY v.id, v.nome, v.ano
    ORDER BY v.ano DESC, v.nome;
END$$

DROP PROCEDURE IF EXISTS sp_atualizar_ano_vestibular$$
CREATE PROCEDURE sp_atualizar_ano_vestibular(IN p_id BIGINT, IN p_ano INT)
BEGIN
    UPDATE vestibular SET ano = p_ano WHERE id = p_id;
END$$

DROP PROCEDURE IF EXISTS sp_cadastrar_livro$$

CREATE PROCEDURE sp_cadastrar_livro(
    IN p_titulo VARCHAR(255),
    IN p_autor VARCHAR(255),
    IN p_vestibular_id BIGINT,
    OUT p_id BIGINT
)
BEGIN
INSERT INTO livro (titulo, autor, vestibular_id)
VALUES (p_titulo, p_autor, p_vestibular_id);

SET p_id = LAST_INSERT_ID();
END$$