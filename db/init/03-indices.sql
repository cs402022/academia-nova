CREATE UNIQUE INDEX inscripcion_activa_unica
ON inscripciones (curso_id, estudiante_id)
WHERE estado <> 'anulada';