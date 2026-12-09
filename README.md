# prjTIW
Project based on Client - Server architecture. The purpose of the prj is to develop a functional Web App for managing expenses among a group of people
## Tech Stack
- Backend : Node JS + Express (framework used to fake an online Server) 
- Frontend : HTML, CSS + Tailwind (powerfull framework used for building frontend side), JS


# Group Expense Manager – Roadmap

**Durata:** 7 working days  
**Impegno stimato:** 36 ore  
**Stack:** Node.js, Express, React, MariaDB (no ORM)

## Day 1 – Setup e database

- [X] UML diagram definition 
- [X] GitHub repo
- [X] Project initialization (Install Node.js + Express)
- [X] Database configuration
- [X] Enviorment variable implementation and configuration (`.env` obv not in the git dirs)
- [X] Creating DB tables
- [X] DB connection check

**Target:** working backend & database .

## Day 2 – Backend: Users & groups

- [X] CRUD users
- [X] CRUD groups
- [ ] User groups recovery 
- [ ] Details group recovery
- [ ] Members/users group adding
- [ ] Leave groups
- [ ] Role managing : ADMIN / MEMBER
- [ ] Endpoints testing (Postman)

**Obiettivo:** complete managing of users and groups.

## Giorno 3 – Backend: expenses

- [ ] Implementare creazione spesa
- [ ] Implementare recupero spese gruppo
- [ ] Implementare modifica spesa
- [ ] Implementare eliminazione spesa
- [ ] Implementare recupero spese utente
- [ ] Implementare calcolo totale spese gruppo
- [ ] Gestire validazione importi
- [ ] Testare endpoint

**Obiettivo:** backend delle spese funzionante.

## Giorno 4 – Frontend: struttura

- [ ] Inizializzare progetto React
- [ ] Configurare routing
- [ ] Creare layout principale
- [ ] Creare Dashboard
- [ ] Creare pagina lista gruppi
- [ ] Creare pagina dettaglio gruppo
- [ ] Creare pagina gestione membri
- [ ] Creare pagina gestione spese
- [ ] Creare form inserimento spesa
- [ ] Utilizzare dati temporanei per i test

**Obiettivo:** frontend navigabile.

## Giorno 5 – Integrazione Full Stack

- [ ] Configurare Axios o Fetch
- [ ] Creare servizio API
- [ ] Collegare Dashboard al backend
- [ ] Collegare gestione gruppi
- [ ] Collegare gestione membri
- [ ] Collegare gestione spese
- [ ] Gestire loading
- [ ] Gestire errori API
- [ ] Gestire risposte vuote
- [ ] Testare flussi completi

**Obiettivo:** frontend collegato al database tramite API.

## Giorno 6 – Autenticazione e sicurezza

- [ ] Implementare registrazione
- [ ] Implementare login
- [ ] Implementare hash password con bcrypt
- [ ] Configurare JWT o sessioni
- [ ] Implementare middleware autenticazione
- [ ] Proteggere endpoint
- [ ] Implementare controllo permessi ADMIN/MEMBER
- [ ] Verificare accesso ai gruppi
- [ ] Verificare permessi sulle spese
- [ ] Testare casi limite

**Obiettivo:** applicazione autenticata e protetta.

## Giorno 7 – Test e rifinitura

- [ ] Risolvere bug principali
- [ ] Migliorare UI/UX
- [ ] Gestire messaggi di errore
- [ ] Inserire dati demo
- [ ] Testare registrazione e login
- [ ] Testare creazione gruppo
- [ ] Testare aggiunta membri
- [ ] Testare inserimento spese
- [ ] Testare abbandono gruppo
- [ ] Verificare conservazione storico spese
- [ ] Scrivere README
- [ ] Preparare dimostrazione finale

**Obiettivo:** MVP funzionante e presentabile.

---

## Priorità delle funzionalità

### Alta priorità
- [ ] Registrazione e login
- [ ] Creazione gruppi
- [ ] Gestione membri e ruoli
- [ ] Inserimento spese
- [ ] Visualizzazione spese
- [ ] Calcolo totali

### Media priorità
- [ ] Modifica spese
- [ ] Eliminazione spese
- [ ] Dashboard riepilogativa

### Bassa priorità
- [ ] Bilanci e debiti tra utenti
- [ ] Notifiche
- [ ] Inviti via email

---

## Stack tecnologico

| Livello | Tecnologia |
|---|---|
| Frontend | React |
| Backend | Node.js + Express |
| Database | MariaDB |
| Database access | Raw SQL queries (senza ORM) |
| Autenticazione | JWT |
| Password hashing | bcrypt |
| HTTP Client | Axios |
| Testing API | Postman / Bruno |
| Versionamento | Git / GitHub |

## Stima delle ore

| Giorno | Ore |
|---|---:|
| Giorno 1 | 5 |
| Giorno 2 | 5 |
| Giorno 3 | 6 |
| Giorno 4 | 6 |
| Giorno 5 | 5 |
| Giorno 6 | 5 |
| Giorno 7 | 4 |
| **Totale** | **36** |

---

## Obiettivo finale

Un utente deve poter:

1. Registrarsi ed effettuare il login.
2. Creare un gruppo.
3. Aggiungere altri membri.
4. Gestire i ruoli dei partecipanti.
5. Inserire spese nel gruppo.
6. Visualizzare le spese e i totali.
7. Abbandonare un gruppo.
8. Consultare lo storico delle spese.

Il progetto deve essere funzionante, documentato e presentabile come progetto portfolio.
