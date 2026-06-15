# Performance Optimization Report

## Baseline Measurements

### Interaction A: Sort countries
- **Commit duration**: 2.9s
- **Render duration**: 184.5ms
- **Screenshot**: ![screenshot](screenshots/baseline/sort-by-population.png)

### Interaction B: Search countries

- **Commit duration**: 1.7s
- **Render duration**: 100.1ms
- **Screenshot**: ![screenshot](screenshots/baseline/search-country.png)

### Interaction C: Change year

- **Commit duration**: 3.1s
- **Render duration**: 27.6ms
- **Screenshot**: ![screenshot](screenshots/baseline/select-year.png)

### Interaction D: Toggle column

- **Commit duration**: 1.6s
- **Render duration**: 35.5ms
- **Screenshot**: ![screenshot](screenshots/baseline/toggle-column.png)

## Measurements after optimization

### Interaction A: Sort countries
- **Commit duration**: 2.8s
- **Render duration**: 30.5ms
- **Screenshot**: ![screenshot](screenshots/optimized/sort-by-population.png)

### Interaction B: Search countries

- **Commit duration**: 1.5s
- **Render duration**: 22.9ms
- **Screenshot**: ![screenshot](screenshots/optimized/search-country.png)

### Interaction C: Change year

- **Commit duration**: 4.4s
- **Render duration**: 7.8ms
- **Screenshot**: ![screenshot](screenshots/optimized/select-year.png)

### Interaction D: Toggle column

- **Commit duration**: 2s
- **Render duration**: 6.8ms
- **Screenshot**: ![screenshot](screenshots/optimized/toggle-column.png)

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement |
| ---------------- | ------------- | -------------- | ----------- |
| Sort countries   | 184.5         | 30.5           | 83.5%       |
| Search countries | 100.1         | 22.9           | 77.1%       |
| Change year      | 27.6          | 7.8            | 71.7%       |
| Toggle column    | 35.5          | 6.8            | 80.8%       |
| **Average**      | **86.9**      | **17**         | **80.4%**   |