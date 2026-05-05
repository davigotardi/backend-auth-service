# Backend Auth Service

> Serviço backend de autenticação e gerenciamento de usuários robusto e seguro

[![TypeScript](https://img.shields.io/badge/TypeScript-90.2%25-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-12%2B-336791?style=for-the-badge&logo=postgresql)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

## 📋 Sobre o Projeto

Um serviço backend de autenticação e gerenciamento de usuários desenvolvido com as melhores práticas de engenharia de software. Utiliza **Clean Architecture** para manutenibilidade e escalabilidade, **Prisma** como ORM para acesso a dados em PostgreSQL, e implementa segurança robusta com **JWT** para autenticação e **Bcrypt** para hash de senhas.

## ✨ Características

- 🔐 **Autenticação Segura** - JWT com refresh tokens e expiração configurável
- 🛡️ **Criptografia de Senhas** - Bcrypt com salt configurável
- 🏗️ **Clean Architecture** - Separação clara de responsabilidades
- 📦 **ORM Moderno** - Prisma para gerenciamento de banco de dados
- 🔍 **Type-Safe** - TypeScript para maior segurança de tipos
- 🐳 **Containerização** - Docker para deploys consistentes
- 📝 **Documentação** - Código bem documentado e comentado
- ✅ **Pronto para Produção** - Segurança e performance otimizadas

## 🛠️ Stack Tecnológico

| Tecnologia | Versão | Descrição |
|---|---|---|
| **Node.js** | 18+ | Runtime JavaScript |
| **TypeScript** | 5.x | Linguagem com tipagem estática |
| **Express** | 4.x | Framework web |
| **Prisma** | 5.x | ORM moderno |
| **PostgreSQL** | 12+ | Banco de dados relacional |
| **JWT** | - | Autenticação baseada em tokens |
| **Bcrypt** | - | Criptografia de senhas |
| **Docker** | - | Containerização |

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+ instalado
- PostgreSQL 12+ configurado
- Git instalado

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/davigotardi/backend-auth-service.git
cd backend-auth-service
