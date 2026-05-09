-- =============================================================================
-- SEED DATA: Default challenges and events
-- =============================================================================

-- Default challenges (from CHALLENGE_META in data/index.js)
INSERT INTO public.challenge_definitions (id, emoji, title, "desc", leaves, is_custom) VALUES
  ('water', '💧', 'Drink 8 Glasses of Water', 'Stay hydrated all day — log it when done!', 10, false),
  ('jog', '🏃', 'Go for a 20-min Jog', 'Get outside for a run and feel the energy!', 20, false),
  ('meditation', '🧘', 'Join a Meditation Session', 'Spend quiet time in the Wellness Lounge.', 20, false),
  ('veggies', '🥦', 'Boost Your Veggie Score', 'Measure your score and eat more vegetables today.', 30, false),
  ('mountain', '🗻', 'Climb 10 Flights of Stairs', 'Take the stairs instead of the elevator — 10 floors up and feel it!', 25, false)
ON CONFLICT (id) DO NOTHING;

-- Default events (from EVENTS in data/index.js)
INSERT INTO public.events (id, badge, title, "desc", "date", location, joined, is_custom) VALUES
  ('yoga', 'CLASS', 'Mindful Morning Yoga', 'A 45-minute guided yoga session to start your workday right. Suitable for all levels. Bring your mat or borrow one from the wellness room.', 'June 12, 2024 · 8:00 AM', 'Conference Room B / Zoom', 25, false),
  ('ergonomics', 'SEMINAR', 'Desk Ergonomics Workshop', 'Learn how to optimise your workspace for physical health. Our certified expert will guide you through posture corrections, desk setup tips and stretches to prevent strain.', 'June 15, 2024 · 2:00 PM', 'Main Hall', 42, false),
  ('steps', 'CHALLENGE', 'Inter-Department Steps Challenge', 'Team up with your department to reach 1 million collective steps by July 31st! Winning department gets a team lunch on the company!', 'July 1 – July 31, 2024', 'Company-wide · Global', 156, false)
ON CONFLICT (id) DO NOTHING;
