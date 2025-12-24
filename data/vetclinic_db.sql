--
-- PostgreSQL database dump
--

-- Dumped from database version 17.2
-- Dumped by pg_dump version 17.2

-- Started on 2025-12-02 17:17:52

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 868 (class 1247 OID 18543)
-- Name: enum_Roles_userRoles; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Roles_userRoles" AS ENUM (
    'ROLE_USER',
    'ROLE_ADMIN',
    'ROLE_VET'
);


ALTER TYPE public."enum_Roles_userRoles" OWNER TO postgres;

--
-- TOC entry 877 (class 1247 OID 18620)
-- Name: enum_Users_role; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."enum_Users_role" AS ENUM (
    'ROLE_USER',
    'ROLE_VET',
    'ROLE_ADMIN'
);


ALTER TYPE public."enum_Users_role" OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 227 (class 1259 OID 20947)
-- Name: Appointments; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Appointments" (
    id uuid NOT NULL,
    "clientId" uuid NOT NULL,
    "petId" uuid NOT NULL,
    "serviceTypeId" uuid NOT NULL,
    "serviceId" uuid NOT NULL,
    "vetId" uuid NOT NULL,
    "appointmentDate" timestamp with time zone NOT NULL,
    description text,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL,
    "userId" uuid
);


ALTER TABLE public."Appointments" OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 20829)
-- Name: Clinics; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Clinics" (
    id uuid NOT NULL,
    name character varying(255),
    location character varying(255) NOT NULL,
    info text,
    phone character varying(255),
    "workingHours" character varying(255),
    image character varying(255)
);


ALTER TABLE public."Clinics" OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 20779)
-- Name: MedicalHistories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."MedicalHistories" (
    id uuid NOT NULL,
    "petId" uuid NOT NULL,
    "visitDate" timestamp with time zone NOT NULL,
    description text
);


ALTER TABLE public."MedicalHistories" OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 20860)
-- Name: Pets; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Pets" (
    id uuid NOT NULL,
    "userId" uuid NOT NULL,
    name character varying(255),
    type character varying(255),
    breed character varying(255),
    age integer,
    weight double precision,
    "commonInfo" text,
    image character varying(255),
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public."Pets" OWNER TO postgres;

--
-- TOC entry 226 (class 1259 OID 20899)
-- Name: Schedules; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Schedules" (
    id uuid NOT NULL,
    "vetId" uuid NOT NULL,
    weekday integer NOT NULL,
    "startTime" time without time zone NOT NULL,
    "endTime" time without time zone NOT NULL,
    "isDayOff" boolean DEFAULT false
);


ALTER TABLE public."Schedules" OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 20713)
-- Name: Services; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Services" (
    id uuid NOT NULL,
    "servicesTypeId" uuid NOT NULL,
    "serviceName" character varying(255) NOT NULL,
    "serviceCost" numeric(10,2) NOT NULL,
    "serviceDuration" time without time zone NOT NULL
);


ALTER TABLE public."Services" OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 20706)
-- Name: ServicesTypes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."ServicesTypes" (
    id uuid NOT NULL,
    "servicesTypeName" character varying(255) NOT NULL,
    "servicesTypeDescription" text,
    "servicesTypeImage" character varying(255)
);


ALTER TABLE public."ServicesTypes" OWNER TO postgres;

--
-- TOC entry 218 (class 1259 OID 20692)
-- Name: Tokens; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Tokens" (
    id uuid NOT NULL,
    "refreshToken" text NOT NULL,
    "userId" uuid NOT NULL
);


ALTER TABLE public."Tokens" OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 20813)
-- Name: UserClinics; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."UserClinics" (
    "userId" uuid NOT NULL,
    "clinicId" uuid NOT NULL
);


ALTER TABLE public."UserClinics" OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 20681)
-- Name: Users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Users" (
    id uuid NOT NULL,
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    role public."enum_Users_role" DEFAULT 'ROLE_USER'::public."enum_Users_role" NOT NULL,
    "isActivated" boolean DEFAULT false,
    "activationLink" character varying(255),
    "profileImage" character varying(255)
);


ALTER TABLE public."Users" OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 20723)
-- Name: VetServicesTypes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."VetServicesTypes" (
    "vetId" uuid NOT NULL,
    "servicesTypeId" uuid NOT NULL,
    "workExperience" integer,
    resume text
);


ALTER TABLE public."VetServicesTypes" OWNER TO postgres;

--
-- TOC entry 4937 (class 0 OID 20947)
-- Dependencies: 227
-- Data for Name: Appointments; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."Appointments" (id, "clientId", "petId", "serviceTypeId", "serviceId", "vetId", "appointmentDate", description, "createdAt", "updatedAt", "userId") VALUES ('d32ea93e-fa64-4447-807c-97e2011a0b0d', '301791e3-5f60-47b3-9c82-d787582ac1cf', 'f998ddda-927d-496f-a87d-6a1588505bce', 'ba6b9645-f9ee-4ef9-843e-78d401b09e50', 'ba6b0645-f9ee-4ef9-843e-78d401b09e52', 'c799604f-79bb-4cd7-94a3-958db319ad65', '2025-06-26 17:00:00+03', 'Плановый осмотр', '2025-06-19 22:21:24.76+03', '2025-06-19 22:21:24.76+03', '301791e3-5f60-47b3-9c82-d787582ac1cf');
INSERT INTO public."Appointments" (id, "clientId", "petId", "serviceTypeId", "serviceId", "vetId", "appointmentDate", description, "createdAt", "updatedAt", "userId") VALUES ('888089d9-64f4-45a2-b3ae-7b3494058be4', '301791e3-5f60-47b3-9c82-d787582ac1cf', 'a94f5d66-aa6d-40cb-bb40-295f273706fc', 'ba6b9645-f9ee-4ef9-843e-78d401b09e50', 'ba6b0645-f9ee-4ef9-843e-78d401b09e51', 'c799604f-79bb-4cd7-94a3-958db319ad65', '2025-06-23 14:30:00+03', 'Чип - А9741И, кастрирован, привит', '2025-06-20 01:43:32.924+03', '2025-06-20 01:43:32.924+03', '301791e3-5f60-47b3-9c82-d787582ac1cf');
INSERT INTO public."Appointments" (id, "clientId", "petId", "serviceTypeId", "serviceId", "vetId", "appointmentDate", description, "createdAt", "updatedAt", "userId") VALUES ('ed7f9e28-3b42-4b9a-9f74-6100a8dc0038', '301791e3-5f60-47b3-9c82-d787582ac1cf', 'e964c636-6fe3-424f-a403-dbacfa618b52', 'ba6b9645-f9ee-4ef9-843e-78d401b09e51', 'ba6b0645-f9ee-4ef9-843e-78d401b09e53', 'c799604f-79bb-4cd7-94a3-958db319ad65', '2025-06-19 12:00:00+03', '', '2025-06-20 10:25:55.001+03', '2025-06-20 10:25:55.001+03', '301791e3-5f60-47b3-9c82-d787582ac1cf');


--
-- TOC entry 4934 (class 0 OID 20829)
-- Dependencies: 224
-- Data for Name: Clinics; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."Clinics" (id, name, location, info, phone, "workingHours", image) VALUES ('6250bf4a-781c-4e5d-a815-8550ac8c689c', 'Друг', 'Калиновского 11, 21', 'Информация ...', '+375 44 451 00 45', 'пн. - пт.: 9:00 - 22:00, суб. - вс.: 11:00 - 17:00', '/images/glass-designed-building-view.jpg');
INSERT INTO public."Clinics" (id, name, location, info, phone, "workingHours", image) VALUES ('27cb6b52-f0f0-4b5d-8319-b12a3561c35e', 'Доктор "Вет"', 'Боровая 23, 12', 'Минская частная ветеринарная клиника', '+375 34 008 22 31', 'пн. - пт.: 9:00 - 22:00, суб. - вс.: 11:00 - 17:00', NULL);
INSERT INTO public."Clinics" (id, name, location, info, phone, "workingHours", image) VALUES ('49de1cae-7590-4b8c-88cb-ad4ed977fe3e', 'Клиника №2', 'Адрес 13, 12', 'Клиника №2. Общая информация', '+375 22 222 22 22', 'пн. - пт.: 9:00 - 22:00, суб. - вс.: 11:00 - 17:00', NULL);
INSERT INTO public."Clinics" (id, name, location, info, phone, "workingHours", image) VALUES ('de655610-1806-4e5a-940e-669abbffa8a6', 'chen', 'Калиновского 11, 21', 'awcs', '+375 34 008 22 31', 'пн. - пт.: 9:00 - 22:00, суб. - вс.: 11:00 - 17:00', NULL);


--
-- TOC entry 4932 (class 0 OID 20779)
-- Dependencies: 222
-- Data for Name: MedicalHistories; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 4935 (class 0 OID 20860)
-- Dependencies: 225
-- Data for Name: Pets; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."Pets" (id, "userId", name, type, breed, age, weight, "commonInfo", image, "createdAt", "updatedAt") VALUES ('1c222840-0236-4cad-8bdd-609e1a20704a', '301791e3-5f60-47b3-9c82-d787582ac1cf', 'Берн', 'Собака', 'Лабрадор', 5, 20, 'Очень дружелюбный', NULL, '2025-06-19 00:49:15.749+03', '2025-06-19 01:50:58.667+03');
INSERT INTO public."Pets" (id, "userId", name, type, breed, age, weight, "commonInfo", image, "createdAt", "updatedAt") VALUES ('f998ddda-927d-496f-a87d-6a1588505bce', '301791e3-5f60-47b3-9c82-d787582ac1cf', 'Барсик', 'Кот', 'Шотландский вислоухий', 3, 10.2, 'Любит спать на подоконнике и холодном полу', NULL, '2025-06-19 00:15:00.291+03', '2025-06-19 01:51:56.927+03');
INSERT INTO public."Pets" (id, "userId", name, type, breed, age, weight, "commonInfo", image, "createdAt", "updatedAt") VALUES ('a94f5d66-aa6d-40cb-bb40-295f273706fc', '301791e3-5f60-47b3-9c82-d787582ac1cf', 'Рыжик', 'Кот', 'Сиамский', 3, 2.6, 'Агрессивный кот', NULL, '2025-06-20 01:42:11.459+03', '2025-06-20 01:42:11.459+03');
INSERT INTO public."Pets" (id, "userId", name, type, breed, age, weight, "commonInfo", image, "createdAt", "updatedAt") VALUES ('e964c636-6fe3-424f-a403-dbacfa618b52', '301791e3-5f60-47b3-9c82-d787582ac1cf', 'Шарик', 'Собака', 'Хаски', 4, 3.2, '..', NULL, '2025-06-20 10:24:45.407+03', '2025-06-20 10:24:45.407+03');


--
-- TOC entry 4936 (class 0 OID 20899)
-- Dependencies: 226
-- Data for Name: Schedules; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('773b6669-c826-42e0-b00d-c97df6e8df7a', 'c799604f-79bb-4cd7-94a3-958db319ad65', 0, '09:00:00', '19:00:00', true);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('b42ae07b-d253-44bf-855a-a0fcc97a02cc', 'c799604f-79bb-4cd7-94a3-958db319ad65', 1, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('f73b302d-898b-40fe-b972-dcbef3451c66', 'c799604f-79bb-4cd7-94a3-958db319ad65', 2, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('d7ea119c-fe09-4736-b105-0a0e53f34214', 'c799604f-79bb-4cd7-94a3-958db319ad65', 3, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('5131a3e6-4422-41ba-aa27-0c71fff71011', 'c799604f-79bb-4cd7-94a3-958db319ad65', 4, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('80323875-b0fb-4a2e-888b-fbbf22885a34', 'c799604f-79bb-4cd7-94a3-958db319ad65', 5, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('70df3ed0-d5d7-49f9-aaaf-a2fd4ef09242', 'c799604f-79bb-4cd7-94a3-958db319ad65', 6, '09:00:00', '19:00:00', true);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('abe89aa1-54c8-48d2-8b4e-92ea089a5f2d', '9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 1, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('50f41cd2-283d-42ae-bc9f-cd0dc6da57ec', '9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 2, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('62bc4243-2715-4eda-b523-40a4484e406e', '9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 3, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('ec4ebae7-0a32-4481-84d4-fe62f813bc70', '9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 4, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('51e8e3d7-577d-4c07-9ef0-cfc44a02b918', '9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 5, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('d38011c5-3018-4a44-a2ac-4214a8ad57e6', '9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 6, '09:00:00', '19:00:00', false);
INSERT INTO public."Schedules" (id, "vetId", weekday, "startTime", "endTime", "isDayOff") VALUES ('7a8d5aa1-e770-429a-90a6-272de2384f1f', '9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 0, '09:00:00', '19:00:00', true);


--
-- TOC entry 4930 (class 0 OID 20713)
-- Dependencies: 220
-- Data for Name: Services; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."Services" (id, "servicesTypeId", "serviceName", "serviceCost", "serviceDuration") VALUES ('ba6b0645-f9ee-4ef9-843e-78d401b09e51', 'ba6b9645-f9ee-4ef9-843e-78d401b09e50', 'Осмотр врача травматолога', 45.00, '00:30:00');
INSERT INTO public."Services" (id, "servicesTypeId", "serviceName", "serviceCost", "serviceDuration") VALUES ('ba6b0645-f9ee-4ef9-843e-78d401b09e52', 'ba6b9645-f9ee-4ef9-843e-78d401b09e50', 'МРТ нижних конечностей', 60.00, '00:30:00');
INSERT INTO public."Services" (id, "servicesTypeId", "serviceName", "serviceCost", "serviceDuration") VALUES ('ba6b0645-f9ee-4ef9-843e-78d401b09e53', 'ba6b9645-f9ee-4ef9-843e-78d401b09e51', 'Осмотр кожных покровов', 24.00, '00:30:00');
INSERT INTO public."Services" (id, "servicesTypeId", "serviceName", "serviceCost", "serviceDuration") VALUES ('ba6b0645-f9ee-4ef9-843e-78d401b09e54', 'ba6b9645-f9ee-4ef9-843e-78d401b09e52', 'Первичный прием врача-терапевта', 60.00, '00:30:00');
INSERT INTO public."Services" (id, "servicesTypeId", "serviceName", "serviceCost", "serviceDuration") VALUES ('ba6b0645-f9ee-4ef9-843e-78d401b09e55', 'ba6b9645-f9ee-4ef9-843e-78d401b09e53', 'Первичный прием врача-эндокринолога', 40.00, '00:30:00');


--
-- TOC entry 4929 (class 0 OID 20706)
-- Dependencies: 219
-- Data for Name: ServicesTypes; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."ServicesTypes" (id, "servicesTypeName", "servicesTypeDescription", "servicesTypeImage") VALUES ('ba6b9645-f9ee-4ef9-843e-78d401b09e50', 'Травматология', 'Область медицины занимающиеся суставами', NULL);
INSERT INTO public."ServicesTypes" (id, "servicesTypeName", "servicesTypeDescription", "servicesTypeImage") VALUES ('ba6b9645-f9ee-4ef9-843e-78d401b09e51', 'Дерматология', 'Область медицины занимающиеся кожными заболеваниями', NULL);
INSERT INTO public."ServicesTypes" (id, "servicesTypeName", "servicesTypeDescription", "servicesTypeImage") VALUES ('ba6b9645-f9ee-4ef9-843e-78d401b09e52', 'Терапевтия', 'Область, занимающаяся диагностикой и лечением внутренних болезней, не требующих хирургического вмешательства', NULL);
INSERT INTO public."ServicesTypes" (id, "servicesTypeName", "servicesTypeDescription", "servicesTypeImage") VALUES ('ba6b9645-f9ee-4ef9-843e-78d401b09e53', 'Эндокринология', 'Раздел медицины, изучающий строение, функции и заболевания эндокринной системы, а также гормоны, которые она вырабатывает', NULL);


--
-- TOC entry 4928 (class 0 OID 20692)
-- Dependencies: 218
-- Data for Name: Tokens; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."Tokens" (id, "refreshToken", "userId") VALUES ('4e5ad71c-2f0d-4127-80ff-a30b355522e7', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InNoZXZhcmRpbmdsZWIxMEBnbWFpbC5jb20iLCJpZCI6ImRmOWYxY2Y1LTg4YjktNDY1NC1iOGZhLTlmOTM1YWRkOWY1YyIsImlzQWN0aXZhdGVkIjp0cnVlLCJyb2xlIjoiUk9MRV9BRE1JTiIsInByb2ZpbGVJbWFnZSI6ImltYWdlLjE3NTAyMzYyNzQxNzguanBnIiwiY2xpbmljSWQiOm51bGwsImNsaW5pY05hbWUiOm51bGwsImlhdCI6MTc1MDQwOTkwMCwiZXhwIjoxNzUzMDAxOTAwfQ.mO37cyWMkIVhw-7brqyjizsYYW9k2eLG568qanl0_II', 'df9f1cf5-88b9-4654-b8fa-9f935add9f5c');


--
-- TOC entry 4933 (class 0 OID 20813)
-- Dependencies: 223
-- Data for Name: UserClinics; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."UserClinics" ("userId", "clinicId") VALUES ('6fe8dced-1878-4ce9-b5a0-6fcf9a92cf2a', '27cb6b52-f0f0-4b5d-8319-b12a3561c35e');
INSERT INTO public."UserClinics" ("userId", "clinicId") VALUES ('c799604f-79bb-4cd7-94a3-958db319ad65', '27cb6b52-f0f0-4b5d-8319-b12a3561c35e');
INSERT INTO public."UserClinics" ("userId", "clinicId") VALUES ('9a8de6f0-28cf-4dfc-bc34-6152cde7a873', '6250bf4a-781c-4e5d-a815-8550ac8c689c');
INSERT INTO public."UserClinics" ("userId", "clinicId") VALUES ('7abcfd56-edeb-4ffd-adb1-107a3fb94e75', '27cb6b52-f0f0-4b5d-8319-b12a3561c35e');


--
-- TOC entry 4927 (class 0 OID 20681)
-- Dependencies: 217
-- Data for Name: Users; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."Users" (id, email, password, role, "isActivated", "activationLink", "profileImage") VALUES ('301791e3-5f60-47b3-9c82-d787582ac1cf', 'anna@gmail.com', '$2a$12$DKWdm1zlKtQrGnV6yj3oGuIhs.nSA3ZTpht86gCfv31eDAexTWQk2', 'ROLE_USER', true, '9d59c3b9-1675-4520-b70c-188f6a81dca0', 'image.1750275101116.jpg');
INSERT INTO public."Users" (id, email, password, role, "isActivated", "activationLink", "profileImage") VALUES ('c799604f-79bb-4cd7-94a3-958db319ad65', 'alexandr@gmail.com', '$2a$12$DKWdm1zlKtQrGnV6yj3oGuIhs.nSA3ZTpht86gCfv31eDAexTWQk2', 'ROLE_VET', true, '82ae46ca-1a9f-4f5d-9711-656458ac238e', 'image.1750257392196.jpg');
INSERT INTO public."Users" (id, email, password, role, "isActivated", "activationLink", "profileImage") VALUES ('7abcfd56-edeb-4ffd-adb1-107a3fb94e75', 'andrey@gmail.com', '$2a$12$DKWdm1zlKtQrGnV6yj3oGuIhs.nSA3ZTpht86gCfv31eDAexTWQk2', 'ROLE_ADMIN', true, '1b944ee9-1667-457c-b98f-f89c8abf678d', 'image.1750399503917.jpg');
INSERT INTO public."Users" (id, email, password, role, "isActivated", "activationLink", "profileImage") VALUES ('6fe8dced-1878-4ce9-b5a0-6fcf9a92cf2a', 'alexey@gmail.com', '$2a$12$DKWdm1zlKtQrGnV6yj3oGuIhs.nSA3ZTpht86gCfv31eDAexTWQk2', 'ROLE_ADMIN', true, '4521000e-ed9f-4657-88b8-c0ba3f424922', NULL);
INSERT INTO public."Users" (id, email, password, role, "isActivated", "activationLink", "profileImage") VALUES ('df9f1cf5-88b9-4654-b8fa-9f935add9f5c', 'shevardingleb10@gmail.com', '$2a$12$DKWdm1zlKtQrGnV6yj3oGuIhs.nSA3ZTpht86gCfv31eDAexTWQk2', 'ROLE_ADMIN', true, '6586f00a-58e8-4369-94cd-cdea22c611d2', 'image.1750236274178.jpg');
INSERT INTO public."Users" (id, email, password, role, "isActivated", "activationLink", "profileImage") VALUES ('9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 'vasiliy@gmail.com', '$2a$12$DKWdm1zlKtQrGnV6yj3oGuIhs.nSA3ZTpht86gCfv31eDAexTWQk2', 'ROLE_VET', true, '9eff07ac-6d6e-45de-89ce-ba9e46e56a93', 'image.1750406653044.jpg');


--
-- TOC entry 4931 (class 0 OID 20723)
-- Dependencies: 221
-- Data for Name: VetServicesTypes; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public."VetServicesTypes" ("vetId", "servicesTypeId", "workExperience", resume) VALUES ('c799604f-79bb-4cd7-94a3-958db319ad65', 'ba6b9645-f9ee-4ef9-843e-78d401b09e50', 9, 'Окончил медицинский университет. Работал в интернатуре 4 года. ');
INSERT INTO public."VetServicesTypes" ("vetId", "servicesTypeId", "workExperience", resume) VALUES ('c799604f-79bb-4cd7-94a3-958db319ad65', 'ba6b9645-f9ee-4ef9-843e-78d401b09e51', 15, 'Окончил университет в Америке. Работал в частной клинике врачом-травматологом 7 лет.');
INSERT INTO public."VetServicesTypes" ("vetId", "servicesTypeId", "workExperience", resume) VALUES ('9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 'ba6b9645-f9ee-4ef9-843e-78d401b09e50', 5, 'Окончил БГУ');
INSERT INTO public."VetServicesTypes" ("vetId", "servicesTypeId", "workExperience", resume) VALUES ('9a8de6f0-28cf-4dfc-bc34-6152cde7a873', 'ba6b9645-f9ee-4ef9-843e-78d401b09e51', 3, '13523');


--
-- TOC entry 4768 (class 2606 OID 20953)
-- Name: Appointments Appointments_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Appointments"
    ADD CONSTRAINT "Appointments_pkey" PRIMARY KEY (id);


--
-- TOC entry 4762 (class 2606 OID 20835)
-- Name: Clinics Clinics_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Clinics"
    ADD CONSTRAINT "Clinics_pkey" PRIMARY KEY (id);


--
-- TOC entry 4758 (class 2606 OID 20785)
-- Name: MedicalHistories MedicalHistories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."MedicalHistories"
    ADD CONSTRAINT "MedicalHistories_pkey" PRIMARY KEY (id);


--
-- TOC entry 4764 (class 2606 OID 20866)
-- Name: Pets Pets_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Pets"
    ADD CONSTRAINT "Pets_pkey" PRIMARY KEY (id);


--
-- TOC entry 4766 (class 2606 OID 20904)
-- Name: Schedules Schedules_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Schedules"
    ADD CONSTRAINT "Schedules_pkey" PRIMARY KEY (id);


--
-- TOC entry 4752 (class 2606 OID 20712)
-- Name: ServicesTypes ServicesTypes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."ServicesTypes"
    ADD CONSTRAINT "ServicesTypes_pkey" PRIMARY KEY (id);


--
-- TOC entry 4754 (class 2606 OID 20717)
-- Name: Services Services_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Services"
    ADD CONSTRAINT "Services_pkey" PRIMARY KEY (id);


--
-- TOC entry 4748 (class 2606 OID 20698)
-- Name: Tokens Tokens_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Tokens"
    ADD CONSTRAINT "Tokens_pkey" PRIMARY KEY (id);


--
-- TOC entry 4750 (class 2606 OID 20700)
-- Name: Tokens Tokens_userId_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Tokens"
    ADD CONSTRAINT "Tokens_userId_key" UNIQUE ("userId");


--
-- TOC entry 4760 (class 2606 OID 20817)
-- Name: UserClinics UserClinics_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."UserClinics"
    ADD CONSTRAINT "UserClinics_pkey" PRIMARY KEY ("userId", "clinicId");


--
-- TOC entry 4744 (class 2606 OID 20691)
-- Name: Users Users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Users"
    ADD CONSTRAINT "Users_email_key" UNIQUE (email);


--
-- TOC entry 4746 (class 2606 OID 20689)
-- Name: Users Users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Users"
    ADD CONSTRAINT "Users_pkey" PRIMARY KEY (id);


--
-- TOC entry 4756 (class 2606 OID 20729)
-- Name: VetServicesTypes VetServicesTypes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."VetServicesTypes"
    ADD CONSTRAINT "VetServicesTypes_pkey" PRIMARY KEY ("vetId", "servicesTypeId");


--
-- TOC entry 4776 (class 2606 OID 20954)
-- Name: Appointments Appointments_clientId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Appointments"
    ADD CONSTRAINT "Appointments_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES public."Users"(id);


--
-- TOC entry 4777 (class 2606 OID 20959)
-- Name: Appointments Appointments_petId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Appointments"
    ADD CONSTRAINT "Appointments_petId_fkey" FOREIGN KEY ("petId") REFERENCES public."Pets"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4778 (class 2606 OID 20969)
-- Name: Appointments Appointments_serviceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Appointments"
    ADD CONSTRAINT "Appointments_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES public."Services"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4779 (class 2606 OID 20964)
-- Name: Appointments Appointments_serviceTypeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Appointments"
    ADD CONSTRAINT "Appointments_serviceTypeId_fkey" FOREIGN KEY ("serviceTypeId") REFERENCES public."ServicesTypes"(id);


--
-- TOC entry 4780 (class 2606 OID 20979)
-- Name: Appointments Appointments_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Appointments"
    ADD CONSTRAINT "Appointments_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."Users"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4781 (class 2606 OID 20974)
-- Name: Appointments Appointments_vetId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Appointments"
    ADD CONSTRAINT "Appointments_vetId_fkey" FOREIGN KEY ("vetId") REFERENCES public."Users"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4774 (class 2606 OID 20867)
-- Name: Pets Pets_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Pets"
    ADD CONSTRAINT "Pets_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."Users"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4775 (class 2606 OID 20905)
-- Name: Schedules Schedules_vetId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Schedules"
    ADD CONSTRAINT "Schedules_vetId_fkey" FOREIGN KEY ("vetId") REFERENCES public."Users"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4770 (class 2606 OID 20718)
-- Name: Services Services_servicesTypeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Services"
    ADD CONSTRAINT "Services_servicesTypeId_fkey" FOREIGN KEY ("servicesTypeId") REFERENCES public."ServicesTypes"(id);


--
-- TOC entry 4769 (class 2606 OID 20701)
-- Name: Tokens Tokens_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Tokens"
    ADD CONSTRAINT "Tokens_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."Users"(id);


--
-- TOC entry 4773 (class 2606 OID 20818)
-- Name: UserClinics UserClinics_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."UserClinics"
    ADD CONSTRAINT "UserClinics_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."Users"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4771 (class 2606 OID 20735)
-- Name: VetServicesTypes VetServicesTypes_servicesTypeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."VetServicesTypes"
    ADD CONSTRAINT "VetServicesTypes_servicesTypeId_fkey" FOREIGN KEY ("servicesTypeId") REFERENCES public."ServicesTypes"(id);


--
-- TOC entry 4772 (class 2606 OID 20730)
-- Name: VetServicesTypes VetServicesTypes_vetId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."VetServicesTypes"
    ADD CONSTRAINT "VetServicesTypes_vetId_fkey" FOREIGN KEY ("vetId") REFERENCES public."Users"(id);


-- Completed on 2025-12-02 17:17:52

--
-- PostgreSQL database dump complete
--

