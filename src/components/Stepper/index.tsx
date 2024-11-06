import { Stepper, Step, StepLabel } from '@mui/material';

// Etapas do stepper
const steps = ['Etapa 1', 'Etapa 2', 'Etapa 3'];

function StepperComponent( step: number ) {
  return (
    <div style={{ width: '50%', margin: 'auto' }}>
      <Stepper activeStep={step}>
        {steps.map((label, index) => (
          <Step key={index}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </div>
  );
}

export default StepperComponent;
