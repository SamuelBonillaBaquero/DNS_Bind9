$TTL 86400
@   IN  SOA ns1.deaw.es. admin.deaw.es. (
        2026011601 ; Serial
        3600       ; Refresh
        1800       ; Retry
        604800     ; Expire
        86400 )    ; Negative Cache TTL

; Registro del servidor de nombres (Añadir punto final)
    IN  NS  ns1.deaw.es.

; Registros A (juicy ya está bien porque es relativo, pero ns1 necesita el punto si es absoluto)
ns1     IN  A   172.20.0.2
juicy   IN  A   172.20.0.10
