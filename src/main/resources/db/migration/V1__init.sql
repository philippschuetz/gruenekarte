CREATE SEQUENCE marker_seq START WITH 1 INCREMENT BY 50;

CREATE SEQUENCE revinfo_seq START WITH 1 INCREMENT BY 50;

CREATE SEQUENCE share_link_seq START WITH 1 INCREMENT BY 50;

CREATE TABLE marker
(
    id          BIGINT NOT NULL,
    name        VARCHAR(255),
    description VARCHAR(255),
    url         VARCHAR(255),
    latitude    DOUBLE PRECISION,
    longitude   DOUBLE PRECISION,
    tag_ids     BIGINT ARRAY,
    CONSTRAINT pk_marker PRIMARY KEY (id)
);

CREATE TABLE revchanges
(
    rev        BIGINT NOT NULL,
    entityname VARCHAR(255)
);

CREATE TABLE revinfo
(
    rev      BIGINT NOT NULL,
    revtstmp BIGINT,
    CONSTRAINT pk_revinfo PRIMARY KEY (rev)
);

CREATE TABLE share_link
(
    id           BIGINT NOT NULL,
    share_token  VARCHAR(255),
    name         VARCHAR(255),
    latitude     DOUBLE PRECISION,
    longitude    DOUBLE PRECISION,
    zoom         BIGINT,
    tag_ids      BIGINT ARRAY,
    count_clicks BOOLEAN,
    clicks_count BIGINT,
    CONSTRAINT pk_sharelink PRIMARY KEY (id)
);

ALTER TABLE share_link
    ADD CONSTRAINT uc_sharelink_sharetoken UNIQUE (share_token);

ALTER TABLE revchanges
    ADD CONSTRAINT fk_revchanges_on_default_tracking_modified_entities_changelog FOREIGN KEY (rev) REFERENCES revinfo (rev);