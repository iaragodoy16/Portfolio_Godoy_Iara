# Sistema de Gestión y Trazabilidad Logística – Andreani

**Año:** 2026  
**Materia:** Ingeniería de Datos  
**Contexto:** Proyecto académico grupal – UADE  
**Tecnología principal:** Microsoft SQL Server / T-SQL

## Descripción

Diseño e implementación de una base de datos relacional orientada a representar los procesos logísticos de distribución de medicamentos. El sistema permite gestionar la información desde la generación de pedidos y la preparación de productos hasta la consolidación de cajas, el despacho, la recepción en destino y la trazabilidad de los lotes.

El proyecto busca asegurar la integridad de los datos y mantener el seguimiento de los productos a lo largo de las distintas etapas del circuito logístico.

## Funcionalidades principales

- Gestión de clientes, destinos, productos, lotes y stock.
- Administración de pedidos y sus respectivos detalles.
- Registro y validación de operaciones de picking.
- Consolidación de productos en cajas y asociación con entregas.
- Registro de la recepción de cajas en destino.
- Trazabilidad de medicamentos por lote durante el proceso logístico.
- Consultas de negocio e indicadores clave de desempeño (KPI).
- Validaciones para prevenir inconsistencias en cantidades, stock, vencimientos y destinos.

## Implementación técnica

- Diseño de un modelo relacional con claves primarias, claves foráneas y restricciones de integridad.
- Desarrollo de funciones definidas por el usuario y vistas.
- Implementación de procedimientos almacenados para las operaciones del circuito logístico.
- Uso de triggers para validar reglas de negocio ante inserciones y modificaciones.
- Manejo de transacciones para preservar la consistencia de las operaciones.
- Scripts de carga de datos y pruebas de funcionamiento, incluyendo escenarios positivos y negativos.

## Tecnologías y conocimientos aplicados

**SQL Server, T-SQL, modelado de bases de datos, normalización, integridad referencial, consultas SQL, JOIN, funciones, vistas, procedimientos almacenados, triggers, transacciones y análisis de indicadores.**

## Repositorio

[Consultar el repositorio Andreani-SQL en GitHub](https://github.com/iaragodoy16/Andreani-SQL)
