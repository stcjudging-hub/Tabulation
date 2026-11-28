-- ============================================================================
-- DEMO / DUMMY DATA - two schools that exercise the tie-break rules
-- Paste into MySQL (Aiven console / Workbench / phpMyAdmin) AFTER
-- database_schema.sql has created the tables.
--
-- Safe to re-run: it first deletes ONLY the two demo schools (matched by their
-- @example.com emails). ON DELETE CASCADE removes their admins, settings,
-- contestants, criteria and scores. No other school is touched.
--
-- Passwords are bcrypt hashes (cost 12). The plain-text logins live in
-- DEMO_CREDENTIALS.md (git-ignored), never in this file.
-- ============================================================================

-- USE `tabulation_db`;   -- uncomment if your connection has no default database

START TRANSACTION;

DELETE FROM `admins`  WHERE `email` IN ('admin.average@example.com', 'admin.ranksum@example.com');
DELETE FROM `schools` WHERE `school_email` IN ('demo.average@example.com', 'demo.ranksum@example.com');

-- ----------------------------------------------------------------------------
-- Demo Academy (Average Mode)  (computation_type = 'average')
-- Expected final standings (verified against backend/utils/ranks.js):
--   #1  Bianca Cruz    avg 88.00  [Tie on 88.00 broken by Talent (40%)]
--   #2  Alyssa Reyes   avg 88.00  [Tie on 88.00 broken by Talent (40%)]
--   #3  Carla Santos   avg 82.00  [TRUE TIE]
--   #3  Diana Lim      avg 82.00  [TRUE TIE]
--   #5  Erika Tan      avg 75.00
-- ----------------------------------------------------------------------------
INSERT INTO `schools` (`school_name`, `school_email`, `school_phone`, `school_address`, `judge_password`, `subscription_plan`, `status`)
VALUES ('Demo Academy (Average Mode)', 'demo.average@example.com', '09170000000', 'Demo Address', '$2b$12$sfF9umHKSOd8xcPVJhBW8uvKit9kQtimIZBIEOVB5kTEUJ7gY3NPq', 'free', 'active');
SET @school_a = LAST_INSERT_ID();

INSERT INTO `admins` (`name`, `email`, `password`, `school_id`)
VALUES ('Demo Average Admin', 'admin.average@example.com', '$2b$12$SlaRP25mDYzw/Z/H7bAdquoHX0P6j4hNj95E9eAyqJ6ApJlhudwpS', @school_a);

INSERT INTO `settings` (`school_id`, `contest_name`, `contest_type`, `judge_count`, `ui_mode`, `computation_type`, `custom_base`, `tie_break_method`, `is_judge_locked`)
VALUES (@school_a, 'Ms. Demo Academy 2026', 'pageant', 3, 'default', 'average', 'average', 'shared', 0);

INSERT INTO `system_config` (`school_id`, `school_name`, `portal_name`, `footer_text`)
VALUES (@school_a, 'Demo Academy (Average Mode)', 'Ms. Demo Academy 2026', 'Demo data - not a real school');

INSERT INTO `criteria` (`school_id`, `name`, `percentage`) VALUES (@school_a, 'Talent', 40);
SET @a_cr1 = LAST_INSERT_ID();
INSERT INTO `criteria` (`school_id`, `name`, `percentage`) VALUES (@school_a, 'Interview', 35);
SET @a_cr2 = LAST_INSERT_ID();
INSERT INTO `criteria` (`school_id`, `name`, `percentage`) VALUES (@school_a, 'Poise', 25);
SET @a_cr3 = LAST_INSERT_ID();

INSERT INTO `contestants` (`school_id`, `name`, `entry_number`) VALUES (@school_a, 'Alyssa Reyes', 1);
SET @a_c1 = LAST_INSERT_ID();
INSERT INTO `contestants` (`school_id`, `name`, `entry_number`) VALUES (@school_a, 'Bianca Cruz', 2);
SET @a_c2 = LAST_INSERT_ID();
INSERT INTO `contestants` (`school_id`, `name`, `entry_number`) VALUES (@school_a, 'Carla Santos', 3);
SET @a_c3 = LAST_INSERT_ID();
INSERT INTO `contestants` (`school_id`, `name`, `entry_number`) VALUES (@school_a, 'Diana Lim', 4);
SET @a_c4 = LAST_INSERT_ID();
INSERT INTO `contestants` (`school_id`, `name`, `entry_number`) VALUES (@school_a, 'Erika Tan', 5);
SET @a_c5 = LAST_INSERT_ID();

INSERT INTO `scores` (`school_id`, `judge_id`, `contestant_id`, `criterion_id`, `score_value`) VALUES
  (@school_a, '1', @a_c1, @a_cr1, 34), (@school_a, '1', @a_c1, @a_cr2, 30), (@school_a, '1', @a_c1, @a_cr3, 24),  -- Judge 1 / Alyssa Reyes = 88
  (@school_a, '1', @a_c2, @a_cr1, 36), (@school_a, '1', @a_c2, @a_cr2, 28), (@school_a, '1', @a_c2, @a_cr3, 24),  -- Judge 1 / Bianca Cruz = 88
  (@school_a, '1', @a_c3, @a_cr1, 32), (@school_a, '1', @a_c3, @a_cr2, 28), (@school_a, '1', @a_c3, @a_cr3, 22),  -- Judge 1 / Carla Santos = 82
  (@school_a, '1', @a_c4, @a_cr1, 31), (@school_a, '1', @a_c4, @a_cr2, 29), (@school_a, '1', @a_c4, @a_cr3, 22),  -- Judge 1 / Diana Lim = 82
  (@school_a, '1', @a_c5, @a_cr1, 28), (@school_a, '1', @a_c5, @a_cr2, 26), (@school_a, '1', @a_c5, @a_cr3, 20),  -- Judge 1 / Erika Tan = 74
  (@school_a, '2', @a_c1, @a_cr1, 34), (@school_a, '2', @a_c1, @a_cr2, 30), (@school_a, '2', @a_c1, @a_cr3, 24),  -- Judge 2 / Alyssa Reyes = 88
  (@school_a, '2', @a_c2, @a_cr1, 36), (@school_a, '2', @a_c2, @a_cr2, 28), (@school_a, '2', @a_c2, @a_cr3, 24),  -- Judge 2 / Bianca Cruz = 88
  (@school_a, '2', @a_c3, @a_cr1, 33), (@school_a, '2', @a_c3, @a_cr2, 27), (@school_a, '2', @a_c3, @a_cr3, 22),  -- Judge 2 / Carla Santos = 82
  (@school_a, '2', @a_c4, @a_cr1, 32), (@school_a, '2', @a_c4, @a_cr2, 28), (@school_a, '2', @a_c4, @a_cr3, 22),  -- Judge 2 / Diana Lim = 82
  (@school_a, '2', @a_c5, @a_cr1, 30), (@school_a, '2', @a_c5, @a_cr2, 25), (@school_a, '2', @a_c5, @a_cr3, 21),  -- Judge 2 / Erika Tan = 76
  (@school_a, '3', @a_c1, @a_cr1, 34), (@school_a, '3', @a_c1, @a_cr2, 30), (@school_a, '3', @a_c1, @a_cr3, 24),  -- Judge 3 / Alyssa Reyes = 88
  (@school_a, '3', @a_c2, @a_cr1, 36), (@school_a, '3', @a_c2, @a_cr2, 28), (@school_a, '3', @a_c2, @a_cr3, 24),  -- Judge 3 / Bianca Cruz = 88
  (@school_a, '3', @a_c3, @a_cr1, 31), (@school_a, '3', @a_c3, @a_cr2, 29), (@school_a, '3', @a_c3, @a_cr3, 22),  -- Judge 3 / Carla Santos = 82
  (@school_a, '3', @a_c4, @a_cr1, 33), (@school_a, '3', @a_c4, @a_cr2, 27), (@school_a, '3', @a_c4, @a_cr3, 22),  -- Judge 3 / Diana Lim = 82
  (@school_a, '3', @a_c5, @a_cr1, 29), (@school_a, '3', @a_c5, @a_cr2, 27), (@school_a, '3', @a_c5, @a_cr3, 19);  -- Judge 3 / Erika Tan = 75

-- ----------------------------------------------------------------------------
-- Demo College (Rank-Sum Mode)  (computation_type = 'rank')
-- Expected final standings (verified against backend/utils/ranks.js):
--   #1  Band Aurora    rank-sum 5
--   #2  Band Blaze     rank-sum 6.5  [Tie on 6.50 broken by Performance (50%)]
--   #3  Band Cosmos    rank-sum 6.5  [Tie on 6.50 broken by Performance (50%)]
--   #4  Band Delta     rank-sum 12
-- ----------------------------------------------------------------------------
INSERT INTO `schools` (`school_name`, `school_email`, `school_phone`, `school_address`, `judge_password`, `subscription_plan`, `status`)
VALUES ('Demo College (Rank-Sum Mode)', 'demo.ranksum@example.com', '09170000000', 'Demo Address', '$2b$12$ZyJnuf9D20vXEIktKQhF.O9z8z4gqrB1nYwAeypPDlYa3dH/aE7aO', 'free', 'active');
SET @school_b = LAST_INSERT_ID();

INSERT INTO `admins` (`name`, `email`, `password`, `school_id`)
VALUES ('Demo Rank-Sum Admin', 'admin.ranksum@example.com', '$2b$12$sEE71ZpJ0e5k11hXx5CGK.Xuqb3pE649ZS19UbWDz0LQjhVVaqAf6', @school_b);

INSERT INTO `settings` (`school_id`, `contest_name`, `contest_type`, `judge_count`, `ui_mode`, `computation_type`, `custom_base`, `tie_break_method`, `is_judge_locked`)
VALUES (@school_b, 'Demo College Battle of the Bands 2026', 'pageant', 3, 'default', 'rank', 'average', 'shared', 0);

INSERT INTO `system_config` (`school_id`, `school_name`, `portal_name`, `footer_text`)
VALUES (@school_b, 'Demo College (Rank-Sum Mode)', 'Demo College Battle of the Bands 2026', 'Demo data - not a real school');

INSERT INTO `criteria` (`school_id`, `name`, `percentage`) VALUES (@school_b, 'Performance', 50);
SET @b_cr1 = LAST_INSERT_ID();
INSERT INTO `criteria` (`school_id`, `name`, `percentage`) VALUES (@school_b, 'Creativity', 30);
SET @b_cr2 = LAST_INSERT_ID();
INSERT INTO `criteria` (`school_id`, `name`, `percentage`) VALUES (@school_b, 'Audience Impact', 20);
SET @b_cr3 = LAST_INSERT_ID();

INSERT INTO `contestants` (`school_id`, `name`, `entry_number`) VALUES (@school_b, 'Band Aurora', 1);
SET @b_c1 = LAST_INSERT_ID();
INSERT INTO `contestants` (`school_id`, `name`, `entry_number`) VALUES (@school_b, 'Band Blaze', 2);
SET @b_c2 = LAST_INSERT_ID();
INSERT INTO `contestants` (`school_id`, `name`, `entry_number`) VALUES (@school_b, 'Band Cosmos', 3);
SET @b_c3 = LAST_INSERT_ID();
INSERT INTO `contestants` (`school_id`, `name`, `entry_number`) VALUES (@school_b, 'Band Delta', 4);
SET @b_c4 = LAST_INSERT_ID();

INSERT INTO `scores` (`school_id`, `judge_id`, `contestant_id`, `criterion_id`, `score_value`) VALUES
  (@school_b, '1', @b_c1, @b_cr1, 45), (@school_b, '1', @b_c1, @b_cr2, 27), (@school_b, '1', @b_c1, @b_cr3, 18),  -- Judge 1 / Band Aurora = 90
  (@school_b, '1', @b_c2, @b_cr1, 43), (@school_b, '1', @b_c2, @b_cr2, 25), (@school_b, '1', @b_c2, @b_cr3, 17),  -- Judge 1 / Band Blaze = 85
  (@school_b, '1', @b_c3, @b_cr1, 42), (@school_b, '1', @b_c3, @b_cr2, 26), (@school_b, '1', @b_c3, @b_cr3, 17),  -- Judge 1 / Band Cosmos = 85
  (@school_b, '1', @b_c4, @b_cr1, 35), (@school_b, '1', @b_c4, @b_cr2, 21), (@school_b, '1', @b_c4, @b_cr3, 14),  -- Judge 1 / Band Delta = 70
  (@school_b, '2', @b_c1, @b_cr1, 40), (@school_b, '2', @b_c1, @b_cr2, 24), (@school_b, '2', @b_c1, @b_cr3, 16),  -- Judge 2 / Band Aurora = 80
  (@school_b, '2', @b_c2, @b_cr1, 46), (@school_b, '2', @b_c2, @b_cr2, 28), (@school_b, '2', @b_c2, @b_cr3, 18),  -- Judge 2 / Band Blaze = 92
  (@school_b, '2', @b_c3, @b_cr1, 39), (@school_b, '2', @b_c3, @b_cr2, 23), (@school_b, '2', @b_c3, @b_cr3, 16),  -- Judge 2 / Band Cosmos = 78
  (@school_b, '2', @b_c4, @b_cr1, 38), (@school_b, '2', @b_c4, @b_cr2, 22), (@school_b, '2', @b_c4, @b_cr3, 15),  -- Judge 2 / Band Delta = 75
  (@school_b, '3', @b_c1, @b_cr1, 43), (@school_b, '3', @b_c1, @b_cr2, 26), (@school_b, '3', @b_c1, @b_cr3, 17),  -- Judge 3 / Band Aurora = 86
  (@school_b, '3', @b_c2, @b_cr1, 42), (@school_b, '3', @b_c2, @b_cr2, 25), (@school_b, '3', @b_c2, @b_cr3, 17),  -- Judge 3 / Band Blaze = 84
  (@school_b, '3', @b_c3, @b_cr1, 45), (@school_b, '3', @b_c3, @b_cr2, 26), (@school_b, '3', @b_c3, @b_cr3, 17),  -- Judge 3 / Band Cosmos = 88
  (@school_b, '3', @b_c4, @b_cr1, 40), (@school_b, '3', @b_c4, @b_cr2, 24), (@school_b, '3', @b_c4, @b_cr3, 16);  -- Judge 3 / Band Delta = 80

COMMIT;
