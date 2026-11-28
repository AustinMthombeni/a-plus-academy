-- Seed default subjects and tutoring packages for A+ Academy

insert into public.subjects (name, grade_range, description, is_active)
values
  ('Mathematics', 'Grades 7–9', 'Building strong algebraic thinking, number sense, geometry, and problem-solving habits for Senior Phase learners.', true),
  ('Natural Sciences', 'Grades 7–9', 'Developing curiosity and clear scientific reasoning across matter, energy, life, and earth systems.', true),
  ('Mathematics', 'Grades 10–12', 'Focused FET preparation covering functions, calculus, trigonometry, Euclidean geometry, and exam technique.', true),
  ('Physical Sciences', 'Grades 10–12', 'Mastering mechanics, electricity, waves, and chemical systems through step-by-step conceptual and numerical practice.', true),
  ('Life Sciences', 'Grades 10–12', 'Structured support for biological processes, genetics, evolution, and clear scientific essay and diagram interpretation.', true),
  ('Geography', 'Grades 10–12', 'Climatology, geomorphology, settlement geography, and practical mapwork skills for confident exam performance.', true)
on conflict (name, grade_range) do nothing;

insert into public.tutoring_packages (slug, name, package_type, price_amount, billing_cycle, hours_included, description, is_active)
values
  ('one-on-one-payg', 'Pay As You Go', 'one-on-one', 170.00, 'per hour', 1, 'Flexible individual sessions ideal for targeted topic revision, test preparation, or occasional support.', true),
  ('one-on-one-6h', '6 Hours Monthly', 'one-on-one', 900.00, 'per month', 6, 'Consistent weekly or bi-weekly support to keep pace with classwork and build steady momentum.', true),
  ('one-on-one-12h', '12 Hours Monthly', 'one-on-one', 1620.00, 'per month', 12, 'Balanced monthly plan for learners tackling multiple subjects or closing foundational gaps.', true),
  ('one-on-one-16h', '16 Hours Monthly', 'one-on-one', 1920.00, 'per month', 16, 'Intensive academic support designed for Matric preparation or multi-subject mastery.', true),
  ('group-monthly', 'Group Tutoring', 'group', 800.00, 'per month', 8, 'Collaborative small-group sessions (8 hours per month) that combine structured teaching with peer learning.', true)
on conflict (slug) do nothing;
