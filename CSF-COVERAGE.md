# Cyber Security Fundamentals

Посчитаны уникальные задания. Карточки используют термины из заданий, их не нужно прибавлять к числу вопросов. Группы Core, Details и Tricky — учебная разбивка, частота появления на экзамене неизвестна.

| № | Модуль | Вопросы | Core | Details | Tricky | Карточки |
|---|---|---:|---:|---:|---:|---:|
| 1 | Cybersecurity Threats, Vulnerabilities, and Attacks | 32 | 10 | 16 | 6 | 28 |
| 2 | Securing Networks | 25 | 10 | 12 | 3 | 24 |
| 3 | Attacking the Foundation | 29 | 7 | 18 | 4 | 24 |
| 4 | Attacking What We Do | 26 | 9 | 12 | 5 | 22 |
| 5 | Wireless Network Communication | 32 | 12 | 17 | 3 | 28 |
| 6 | Network Security Infrastructure | 23 | 7 | 12 | 4 | 21 |
| 7 | The Windows Operating System | 35 | 3 | 21 | 11 | 32 |
| 8 | Linux Overview | 32 | 7 | 16 | 9 | 28 |
| 9 | System and Endpoint Protection | 22 | 7 | 13 | 2 | 20 |
| 10 | Cybersecurity Principles, Practices, and Processes | 26 | 10 | 14 | 2 | 24 |
| 11 | Understanding Defense | 25 | 5 | 16 | 4 | 21 |
| 12 | System and Network Defense | 32 | 7 | 18 | 7 | 29 |
| 13 | Access Control | 35 | 18 | 11 | 6 | 30 |
| 14 | Access Control Lists | 24 | 5 | 12 | 7 | 20 |
| 15 | Firewall Technologies | 19 | 7 | 7 | 5 | 16 |
| 16 | Zone-Based Policy Firewalls | 19 | 8 | 6 | 5 | 16 |
| 17 | Cloud Security | 28 | 9 | 14 | 5 | 25 |
| 18 | Cryptography | 32 | 11 | 18 | 3 | 28 |
| 19 | Technologies and Protocols | 26 | 8 | 15 | 3 | 21 |
| 20 | Network Security Data | 27 | 5 | 14 | 8 | 24 |
| 21 | Evaluating Alerts | 25 | 9 | 12 | 4 | 21 |
| 22 | Governance and Compliance | 40 | 10 | 26 | 4 | 36 |
| 23 | Network Security Testing | 30 | 8 | 18 | 4 | 27 |
| 24 | Threat Intelligence | 23 | 11 | 8 | 4 | 22 |
| 25 | Endpoint Vulnerability Assessment | 30 | 7 | 16 | 7 | 25 |
| 26 | Risk Management and Security Controls | 20 | 6 | 9 | 5 | 16 |
| 27 | Digital Forensics and Incident Analysis and Response | 36 | 9 | 17 | 10 | 32 |
| | Всего | 753 | 225 | 388 | 140 | 660 |

[Сверка 180 заданий по модулям и постоянным ID](CSF-PRACTICE.md). Для проверки терминов использованы [STIX 2.1](https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html), [TAXII 2.1](https://docs.oasis-open.org/cti/taxii/v2.1/os/taxii-v2.1-os.html), [EAP](https://www.rfc-editor.org/info/rfc3748/) и [Cisco NetFlow](https://www.cisco.com/c/en/us/td/docs/ios/12_4/netflow/configuration/guide/onf_ov.pdf).


Основой послужили три локальных PDF Cybersecurity Essentials (1–13, 14–21, 22–27), образец экзамена, примеры мидтерма и [материалы преподавателя](https://csf.seruen.kz/#/notes). Формулировки тренировочные. Таблица показывает распределение банка, она не подтверждает охват каждой строки слайда.

## Уточнения к ключам

- Вопрос Address4 специально помечен как проверка формулировки преподавателя и исключён из Exam Mode. Стандартная четырёхадресная схема описана в [IEEE 802.11 tutorial](https://www2.seas.gwu.edu/~cheng/232/LectureNotes/802.11-tutorial.pdf#page=20).
- Вопросы о классах сертификатов относятся к таблице лекции. Состав инструментов Security Onion и роли в NIST относятся к версиям из курса.
- Оценки CVSS относятся к [версии 3.1](https://www.first.org/cvss/v3.1/specification-document). Для ISO/IEC 27002 использовано [описание ISO](https://www.iso.org/standard/75652.html). Для FERPA — [определение Eligible Student](https://studentprivacy.ed.gov/content/eligible-student).

## Поддержка

Файл data/cyber.js задаёт cyberQuestions и csGlossary. Храните постоянный id даже при редактировании текста. Поле module задаёт номер, t — название, level — группу, family — связанные варианты для разнесения по экзаменам, a — индекс правильного ответа с нуля в массиве o. Пометка courseOnly исключает элемент из пробных экзаменов. Для карточки нужны term, meaning, category и при наличии full. После изменений выполните node build.mjs из корня проекта.
