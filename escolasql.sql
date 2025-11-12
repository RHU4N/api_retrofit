#CREATE DATABASE escola; 
USE escola; 
# CREATE TABLE funcionario (
#    id_funcionario INT AUTO_INCREMENT PRIMARY KEY,
#    nome VARCHAR(100) NOT NULL,
#    email VARCHAR(120) NOT NULL,
#    senha VARCHAR(60) NOT NULL,
#    cargo VARCHAR(60) NOT NULL
#); 
#INSERT INTO funcionario (nome, email, senha, cargo) VALUES 
#('Ana Silva','ana@teste.com','123','Atendente'), 
#('Bruno Souza','bruno@teste.com','123','Gerente'), 
#('Carla Nunes','carla@teste.com','abc','Caixa'); 


CREATE TABLE estudantes (
    id_estudante INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL,
    senha VARCHAR(60) NOT NULL,
    turma VARCHAR(60) NOT NULL
); 
INSERT INTO estudantes (nome, email, senha, turma) VALUES 
('Ana Julia','anaJu@teste.com','123','3°B'), 
('Bruno Silva','brunoSil@teste.com','123','5°A'), 
('Carla Diaz','carlaSiz@teste.com','abc','7°C'); 