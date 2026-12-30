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
    CONSTRAINT pk_marker PRIMARY KEY (id)
);

CREATE TABLE marker_tag_ids
(
    marker_id BIGINT NOT NULL,
    tag_ids   BIGINT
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
    count_clicks BOOLEAN,
    clicks_count BIGINT,
    CONSTRAINT pk_sharelink PRIMARY KEY (id)
);

CREATE TABLE share_link_tag_ids
(
    share_link_id BIGINT NOT NULL,
    tag_ids       BIGINT
);

ALTER TABLE share_link
    ADD CONSTRAINT uc_sharelink_sharetoken UNIQUE (share_token);

ALTER TABLE marker_tag_ids
    ADD CONSTRAINT fk_marker_tagids_on_marker FOREIGN KEY (marker_id) REFERENCES marker (id);

ALTER TABLE revchanges
    ADD CONSTRAINT fk_revchanges_on_default_tracking_modified_entities_changelog FOREIGN KEY (rev) REFERENCES revinfo (rev);

ALTER TABLE share_link_tag_ids
    ADD CONSTRAINT fk_sharelink_tagids_on_share_link FOREIGN KEY (share_link_id) REFERENCES share_link (id);