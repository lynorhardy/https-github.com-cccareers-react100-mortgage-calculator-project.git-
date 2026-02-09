# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

/* WIREFRAME COMPONENT TREE
<App>
  <CalculatorCard>
    <Title />
    <Form>
      <Field label="Loan Balance ($)">
        <NumberInput data-testid="balance" />
      </Field>

      <Field label="Interest Rate (%)">
        <NumberInput data-testid="rate" step="0.01" />
      </Field>

      <Field label="Loan Term (years)">
        <Select data-testid="term">
          <option value="15">15</option>
          <option value="30">30</option>
        </Select>
      </Field>

      <Button data-testid="submit" />
    </Form>

    <OutputPanel>
      <div id="output" data-testid="output" />
    </OutputPanel>
  </CalculatorCard>
</App>
*/
# https-github.com-cccareers-react100-mortgage-calculator-project.git-
