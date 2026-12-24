# Cyber Security Fundamentals

Посчитаны уникальные задания. Карточки используют термины из заданий, их не нужно прибавлять к числу вопросов. Группы Core, Details и Tricky — учебная разбивка, частота появления на экзамене неизвестна.

| № | Модуль | Вопросы | Core | Details | Tricky | Карточки |
|---|---|---:|---:|---:|---:|---:|
| 1 | Cybersecurity Threats, Vulnerabilities, and Attacks | 32 | 10 | 16 | 6 | 28 |
| 2 | Securing Networks | 25 | 10 | 12 | 3 | 24 |
| 3 | Attacking the Foundation | 24 | 6 | 15 | 3 | 20 |
| 4 | Attacking What We Do | 23 | 8 | 12 | 3 | 20 |
| 5 | Wireless Network Communication | 32 | 12 | 17 | 3 | 28 |
| 6 | Network Security Infrastructure | 22 | 7 | 11 | 4 | 20 |
| 7 | The Windows Operating System | 35 | 3 | 21 | 11 | 32 |
| 8 | Linux Overview | 32 | 7 | 16 | 9 | 28 |
| 9 | System and Endpoint Protection | 22 | 7 | 13 | 2 | 20 |
| 10 | Cybersecurity Principles, Practices, and Processes | 26 | 10 | 14 | 2 | 24 |
| 11 | Understanding Defense | 23 | 4 | 15 | 4 | 20 |
| 12 | System and Network Defense | 31 | 7 | 18 | 6 | 28 |
| 13 | Access Control | 31 | 17 | 10 | 4 | 28 |
| 14 | Access Control Lists | 23 | 4 | 12 | 7 | 20 |
| 15 | Firewall Technologies | 19 | 7 | 7 | 5 | 16 |
| 16 | Zone-Based Policy Firewalls | 19 | 8 | 6 | 5 | 16 |
| 17 | Cloud Security | 27 | 9 | 13 | 5 | 24 |
| 18 | Cryptography | 31 | 10 | 18 | 3 | 28 |
| 19 | Technologies and Protocols | 23 | 8 | 13 | 2 | 20 |
| 20 | Network Security Data | 27 | 5 | 14 | 8 | 24 |
| 21 | Evaluating Alerts | 24 | 8 | 12 | 4 | 20 |
| 22 | Governance and Compliance | 40 | 10 | 26 | 4 | 36 |
| 23 | Network Security Testing | 26 | 7 | 16 | 3 | 24 |
| 24 | Threat Intelligence | 21 | 10 | 7 | 4 | 20 |
| 25 | Endpoint Vulnerability Assessment | 28 | 5 | 16 | 7 | 24 |
| 26 | Risk Management and Security Controls | 20 | 6 | 9 | 5 | 16 |
| 27 | Digital Forensics and Incident Analysis and Response | 36 | 9 | 17 | 10 | 32 |
| | Всего | 722 | 214 | 376 | 132 | 640 |

Основой послужили три локальных PDF Cybersecurity Essentials (1–13, 14–21, 22–27), образец экзамена, примеры мидтерма и [материалы преподавателя](https://csf.seruen.kz/#/notes). Формулировки тренировочные. Таблица показывает распределение банка, она не подтверждает охват каждой строки слайда.

## Уточнения к ключам

- Вопрос Address4 специально помечен как проверка формулировки преподавателя и исключён из Exam Mode. Стандартная четырёхадресная схема описана в [IEEE 802.11 tutorial](https://www2.seas.gwu.edu/~cheng/232/LectureNotes/802.11-tutorial.pdf#page=20).
- Вопросы о классах сертификатов относятся к таблице лекции. Состав инструментов Security Onion и роли в NIST относятся к версиям из курса.
- Оценки CVSS относятся к [версии 3.1](https://www.first.org/cvss/v3.1/specification-document). Для ISO/IEC 27002 использовано [описание ISO](https://www.iso.org/standard/75652.html). Для FERPA — [определение Eligible Student](https://studentprivacy.ed.gov/content/eligible-student).

## Поддержка

Файл data/cyber.js задаёт cyberQuestions и csGlossary. Храните постоянный id даже при редактировании текста. Поле module задаёт номер, t — название, level — группу, family — связанные варианты для разнесения по экзаменам, a — индекс правильного ответа с нуля в массиве o. Пометка courseOnly исключает элемент из пробных экзаменов. Для карточки нужны term, meaning, category и при наличии full. После изменений выполните node build.mjs из корня проекта.
