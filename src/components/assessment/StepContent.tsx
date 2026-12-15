import type { AssessmentData, StepId } from '@/types/assessment';
import {
  CheckboxField,
  FormGrid,
  RangeField,
  SelectField,
  StepHeader,
  TextField,
} from './FormControls';

interface StepContentProps {
  step: StepId;
  data: AssessmentData;
  errors: Record<string, string>;
  update: (field: keyof AssessmentData, value: AssessmentData[keyof AssessmentData]) => void;
}

const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];
const smokingOptions = [
  { value: 'never', label: 'Never smoked' },
  { value: 'former', label: 'Former smoker' },
  { value: 'current', label: 'Current smoker' },
];
const alcoholOptions = [
  { value: 'none', label: 'None' },
  { value: 'light', label: 'Light (1–3 drinks/week)' },
  { value: 'moderate', label: 'Moderate (4–10 drinks/week)' },
  { value: 'heavy', label: 'Heavy (10+ drinks/week)' },
];
const activityOptions = [
  { value: 'sedentary', label: 'Sedentary (little or no exercise)' },
  { value: 'light', label: 'Light (1–3 days/week)' },
  { value: 'moderate', label: 'Moderate (3–5 days/week)' },
  { value: 'active', label: 'Active (5–7 days/week)' },
  { value: 'very_active', label: 'Very active (daily intense exercise)' },
];
const dietOptions = [
  { value: 'poor', label: 'Poor (mostly processed foods)' },
  { value: 'fair', label: 'Fair (some healthy choices)' },
  { value: 'good', label: 'Good (mostly healthy)' },
  { value: 'excellent', label: 'Excellent (whole foods, balanced)' },
];
const frequencyOptions = [
  { value: 0, label: 'Not at all' },
  { value: 1, label: 'Several days' },
  { value: 2, label: 'More than half the days' },
  { value: 3, label: 'Nearly every day' },
];
const familyOptions = ['Diabetes', 'Heart disease', 'Stroke', 'Cancer', 'Hypertension'];

export function StepContent({ step, data, errors, update }: StepContentProps) {
  switch (step) {
    case 'profile':
      return (
        <section aria-labelledby="profile-title">
          <StepHeader
            title="Tell us about yourself"
            description="These details help personalize your assessment. Your data stays in this browser."
          />
          <FormGrid>
            <TextField
              id="name"
              label="Full name"
              value={data.name}
              onChange={(value) => update('name', value)}
              error={errors.name}
              placeholder="Your full name"
              autoComplete="name"
              required
            />
            <TextField
              id="email"
              label="Email address"
              type="email"
              value={data.email}
              onChange={(value) => update('email', value)}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
            <TextField
              id="birthday"
              label="Date of birth"
              type="date"
              value={data.birthday}
              onChange={(value) => update('birthday', value)}
              error={errors.birthday}
              max={new Date().toISOString().split('T')[0]}
              required
            />
          </FormGrid>
        </section>
      );

    case 'metrics':
      return (
        <section aria-labelledby="metrics-title">
          <StepHeader
            title="Body measurements"
            description="Accurate measurements improve BMI and body-composition estimates. Waist and hip values are optional."
          />
          <FormGrid>
            <RangeField
              id="weight"
              label="Weight"
              value={data.weight}
              onChange={(value) => update('weight', value)}
              min={30}
              max={250}
              unit=" kg"
              error={errors.weight}
            />
            <RangeField
              id="height"
              label="Height"
              value={data.height}
              onChange={(value) => update('height', value)}
              min={100}
              max={230}
              unit=" cm"
              error={errors.height}
            />
            <SelectField
              id="gender"
              label="Gender"
              value={data.gender}
              onChange={(value) => update('gender', value)}
              options={genderOptions}
              error={errors.gender}
              required
            />
            <RangeField
              id="waist"
              label="Waist circumference (optional)"
              value={data.waistCircumference ?? 80}
              onChange={(value) => update('waistCircumference', value)}
              min={40}
              max={180}
              unit=" cm"
            />
            <RangeField
              id="hip"
              label="Hip circumference (optional)"
              value={data.hipCircumference ?? 95}
              onChange={(value) => update('hipCircumference', value)}
              min={40}
              max={180}
              unit=" cm"
            />
          </FormGrid>
        </section>
      );

    case 'vitals':
      return (
        <section aria-labelledby="vitals-title">
          <StepHeader
            title="Vital signs"
            description="Enter a recent resting blood pressure and heart-rate reading if you have one."
          />
          <FormGrid>
            <TextField
              id="systolic"
              label="Systolic blood pressure"
              type="number"
              value={data.systolicBP}
              onChange={(value) => update('systolicBP', Number(value))}
              error={errors.systolicBP}
              min={60}
              max={250}
              hint="Top number, in mmHg"
              required
            />
            <TextField
              id="diastolic"
              label="Diastolic blood pressure"
              type="number"
              value={data.diastolicBP}
              onChange={(value) => update('diastolicBP', Number(value))}
              error={errors.diastolicBP}
              min={30}
              max={150}
              hint="Bottom number, in mmHg"
              required
            />
            <TextField
              id="heart-rate"
              label="Resting heart rate"
              type="number"
              value={data.heartRate}
              onChange={(value) => update('heartRate', Number(value))}
              error={errors.heartRate}
              min={30}
              max={220}
              hint="Beats per minute"
              required
            />
          </FormGrid>
        </section>
      );

    case 'lifestyle':
      return (
        <section aria-labelledby="lifestyle-title">
          <StepHeader
            title="Lifestyle habits"
            description="Everyday habits can meaningfully affect your physical and mental health risk."
          />
          <FormGrid>
            <SelectField
              id="smoking"
              label="Smoking status"
              value={data.smoking}
              onChange={(value) => update('smoking', value)}
              options={smokingOptions}
              required
            />
            <SelectField
              id="alcohol"
              label="Alcohol consumption"
              value={data.alcoholConsumption}
              onChange={(value) => update('alcoholConsumption', value)}
              options={alcoholOptions}
              required
            />
            <SelectField
              id="activity"
              label="Physical activity"
              value={data.physicalActivity}
              onChange={(value) => update('physicalActivity', value)}
              options={activityOptions}
              required
            />
            <SelectField
              id="diet"
              label="Overall diet quality"
              value={data.dietQuality}
              onChange={(value) => update('dietQuality', value)}
              options={dietOptions}
              required
            />
            <RangeField
              id="sleep-hours"
              label="Sleep per night"
              value={data.sleepHours}
              onChange={(value) => update('sleepHours', value)}
              min={0}
              max={14}
              step={0.5}
              unit=" hrs"
              error={errors.sleepHours}
            />
            <RangeField
              id="stress"
              label="Current stress level"
              value={data.stressLevel}
              onChange={(value) => update('stressLevel', value)}
              min={1}
              max={10}
              unit="/10"
              error={errors.stressLevel}
              hint="1 = very relaxed, 10 = extremely stressed"
            />
          </FormGrid>
        </section>
      );

    case 'history':
      return (
        <section aria-labelledby="history-title">
          <StepHeader
            title="Medical history"
            description="Select any conditions you currently have or have been diagnosed with. All fields are optional."
          />
          <div className="checkbox-grid">
            <CheckboxField
              id="diabetes"
              label="Diabetes"
              checked={data.diabetes}
              onChange={(value) => update('diabetes', value)}
            />
            <CheckboxField
              id="hypertension"
              label="Hypertension"
              checked={data.hypertension}
              onChange={(value) => update('hypertension', value)}
            />
            <CheckboxField
              id="heart-disease"
              label="Heart disease"
              checked={data.heartDisease}
              onChange={(value) => update('heartDisease', value)}
            />
            <CheckboxField
              id="stroke"
              label="Previous stroke"
              checked={data.stroke}
              onChange={(value) => update('stroke', value)}
            />
            <CheckboxField
              id="cholesterol"
              label="High cholesterol"
              checked={data.highCholesterol}
              onChange={(value) => update('highCholesterol', value)}
            />
          </div>
          <fieldset className="family-history">
            <legend className="form-label">Family history</legend>
            <div className="checkbox-grid">
              {familyOptions.map((condition) => {
                const checked = data.familyHistory.includes(condition);
                return (
                  <CheckboxField
                    key={condition}
                    id={`family-${condition}`}
                    label={condition}
                    checked={checked}
                    onChange={(value) =>
                      update(
                        'familyHistory',
                        value
                          ? [...data.familyHistory, condition]
                          : data.familyHistory.filter((item) => item !== condition)
                      )
                    }
                  />
                );
              })}
            </div>
          </fieldset>
          <FormGrid>
            <TextField
              id="medications"
              label="Current medications (optional)"
              value={data.medications}
              onChange={(value) => update('medications', value)}
              placeholder="Separate with commas"
            />
            <TextField
              id="allergies"
              label="Allergies (optional)"
              value={data.allergies}
              onChange={(value) => update('allergies', value)}
              placeholder="Separate with commas"
            />
          </FormGrid>
        </section>
      );

    case 'mind':
      return (
        <section aria-labelledby="mind-title">
          <StepHeader
            title="Mental wellbeing check"
            description="Over the last two weeks, how often have you experienced the following? This is a screening, not a diagnosis."
          />
          <div className="screening-group">
            <h3>Mood screening (PHQ-2)</h3>
            <FormGrid>
              <SelectField
                id="phq-interest"
                label="Little interest or pleasure in doing things"
                value={data.phq2Interest}
                onChange={(value) => update('phq2Interest', Number(value))}
                options={frequencyOptions}
                required
              />
              <SelectField
                id="phq-mood"
                label="Feeling down, depressed, or hopeless"
                value={data.phq2Mood}
                onChange={(value) => update('phq2Mood', Number(value))}
                options={frequencyOptions}
                required
              />
            </FormGrid>
          </div>
          <div className="screening-group">
            <h3>Anxiety screening (GAD-2)</h3>
            <FormGrid>
              <SelectField
                id="gad-nervous"
                label="Feeling nervous, anxious, or on edge"
                value={data.gad2Nervous}
                onChange={(value) => update('gad2Nervous', Number(value))}
                options={frequencyOptions}
                required
              />
              <SelectField
                id="gad-worry"
                label="Not being able to stop or control worrying"
                value={data.gad2Worry}
                onChange={(value) => update('gad2Worry', Number(value))}
                options={frequencyOptions}
                required
              />
            </FormGrid>
          </div>
          <FormGrid>
            <RangeField
              id="sleep-quality"
              label="Sleep quality"
              value={data.sleepQuality}
              onChange={(value) => update('sleepQuality', value)}
              min={1}
              max={5}
              unit="/5"
              hint="1 = very poor, 5 = excellent"
            />
            <RangeField
              id="social-support"
              label="Social support"
              value={data.socialSupport}
              onChange={(value) => update('socialSupport', value)}
              min={1}
              max={5}
              unit="/5"
              hint="1 = no support, 5 = strong support"
            />
          </FormGrid>
        </section>
      );

    case 'nutrition':
      return (
        <section aria-labelledby="nutrition-title">
          <StepHeader
            title="A typical day on your plate"
            description="Estimate your usual daily servings. Your answers are used only to calculate your diet-quality score."
          />
          <FormGrid>
            <RangeField
              id="fruit"
              label="Fruit servings"
              value={data.fruitServings}
              onChange={(value) => update('fruitServings', value)}
              min={0}
              max={12}
              unit="/day"
            />
            <RangeField
              id="vegetables"
              label="Vegetable servings"
              value={data.vegetableServings}
              onChange={(value) => update('vegetableServings', value)}
              min={0}
              max={12}
              unit="/day"
            />
            <RangeField
              id="grains"
              label="Whole-grain servings"
              value={data.wholeGrains}
              onChange={(value) => update('wholeGrains', value)}
              min={0}
              max={12}
              unit="/day"
            />
            <RangeField
              id="protein"
              label="Protein servings"
              value={data.proteinServings}
              onChange={(value) => update('proteinServings', value)}
              min={0}
              max={12}
              unit="/day"
            />
            <RangeField
              id="sugary-drinks"
              label="Sugary drinks"
              value={data.sugaryDrinks}
              onChange={(value) => update('sugaryDrinks', value)}
              min={0}
              max={10}
              unit="/day"
            />
            <RangeField
              id="processed-food"
              label="Processed food servings"
              value={data.processedFood}
              onChange={(value) => update('processedFood', value)}
              min={0}
              max={10}
              unit="/day"
            />
            <RangeField
              id="water"
              label="Water intake"
              value={data.waterIntake}
              onChange={(value) => update('waterIntake', value)}
              min={0}
              max={15}
              unit=" glasses"
            />
          </FormGrid>
        </section>
      );
  }
}
