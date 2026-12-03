-- Normalize stored identity references before login paths begin returning lower-case emails.
-- Keep rows with colliding normalized keys unchanged instead of merging their data.
UPDATE users SET email = lower(trim(email))
WHERE email <> lower(trim(email)) AND email <> 'UNKNOWN_EMAIL'
  AND NOT EXISTS (SELECT 1 FROM users AS existing
                  WHERE lower(trim(existing.email)) = lower(trim(users.email))
                    AND existing.email <> users.email);

UPDATE workspace_log SET email = lower(trim(email))
WHERE email <> lower(trim(email)) AND email <> 'UNKNOWN_EMAIL';

UPDATE workspace_log SET authored_by = lower(trim(authored_by))
WHERE authored_by <> lower(trim(authored_by)) AND authored_by <> 'UNKNOWN_EMAIL';

UPDATE confirmation_log SET authored_by = lower(trim(authored_by))
WHERE authored_by <> lower(trim(authored_by)) AND authored_by <> 'UNKNOWN_EMAIL';

UPDATE subscription_log SET authored_by = lower(trim(authored_by))
WHERE authored_by <> lower(trim(authored_by)) AND authored_by <> 'UNKNOWN_EMAIL';

UPDATE reports SET author_email = lower(trim(author_email))
WHERE author_email <> lower(trim(author_email)) AND author_email <> 'UNKNOWN_EMAIL';

UPDATE connections SET author_email = lower(trim(author_email))
WHERE author_email <> lower(trim(author_email)) AND author_email <> 'UNKNOWN_EMAIL';

UPDATE report_snapshots SET author_email = lower(trim(author_email))
WHERE author_email <> lower(trim(author_email)) AND author_email <> 'UNKNOWN_EMAIL';

UPDATE dataset_snapshots SET author_email = lower(trim(author_email))
WHERE author_email <> lower(trim(author_email)) AND author_email <> 'UNKNOWN_EMAIL';

UPDATE query_snapshots SET author_email = lower(trim(author_email))
WHERE author_email <> lower(trim(author_email)) AND author_email <> 'UNKNOWN_EMAIL';

UPDATE report_access_log SET email = lower(trim(email))
WHERE email <> lower(trim(email)) AND email <> 'UNKNOWN_EMAIL';

UPDATE report_access_log SET authored_by = lower(trim(authored_by))
WHERE authored_by <> lower(trim(authored_by)) AND authored_by <> 'UNKNOWN_EMAIL';

UPDATE report_analytics SET email = lower(trim(email))
WHERE email <> lower(trim(email)) AND email <> 'UNKNOWN_EMAIL'
  AND NOT EXISTS (SELECT 1 FROM report_analytics AS existing
                  WHERE lower(trim(existing.email)) = lower(trim(report_analytics.email))
                    AND existing.email <> report_analytics.email
                    AND existing.report_id = report_analytics.report_id);

UPDATE report_visit_events SET email = lower(trim(email))
WHERE email <> lower(trim(email)) AND email <> 'UNKNOWN_EMAIL';

UPDATE track_events SET email = lower(trim(email))
WHERE email <> lower(trim(email)) AND email <> 'UNKNOWN_EMAIL';

UPDATE device_auth_log SET email = lower(trim(email))
WHERE email <> lower(trim(email)) AND email <> 'UNKNOWN_EMAIL';

