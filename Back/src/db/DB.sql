CREATE DATABASE if NOT EXISTS futbol_equipos;
use futbol_equipos;

CREATE TABLE equipos(
    id_equipo INT auto_increment PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);