-- Rename machine enum values from Macedonian to English
ALTER TABLE machines DROP CONSTRAINT machines_machine_type_check;
ALTER TABLE machines DROP CONSTRAINT machines_status_check;

UPDATE machines SET machine_type = CASE machine_type
    WHEN 'PERENJE' THEN 'WASHER'
    WHEN 'SUSHENJE' THEN 'DRYER'
    ELSE machine_type
END;

UPDATE machines SET status = CASE status
    WHEN 'ISPRAVNA' THEN 'WORKING'
    WHEN 'NEISPRAVNA' THEN 'OUT_OF_ORDER'
    ELSE status
END;

ALTER TABLE machines ADD CONSTRAINT machines_machine_type_check CHECK (machine_type IN ('WASHER', 'DRYER'));
ALTER TABLE machines ADD CONSTRAINT machines_status_check CHECK (status IN ('WORKING', 'OUT_OF_ORDER'));

-- Translate the seeded locations
UPDATE machines SET location = 'Floor 1 - Laundry room' WHERE location = 'Kat 1 - Perachka soba';
UPDATE machines SET location = 'Floor 3 - Laundry room' WHERE location = 'Kat 3 - Perachka soba';
