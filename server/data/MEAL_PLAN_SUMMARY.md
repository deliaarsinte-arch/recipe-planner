# 7-Day Meal Plan Summary

## Week of March 24, 2026

```
┌─────────────┬────────────────────────────────────┬──────────┬────────┬─────────────────┐
│     DAY     │              RECIPE                │ CUISINE  │  TIME  │      TAGS       │
├─────────────┼────────────────────────────────────┼──────────┼────────┼─────────────────┤
│  Monday     │ Tomatensoep met Basilicum          │ Dutch    │ 35 min │ vegetarian      │
│  3/24       │ (Creamy Tomato Basil Soup)         │          │        │ soup            │
├─────────────┼────────────────────────────────────┼──────────┼────────┼─────────────────┤
│  Tuesday    │ Kip Teriyaki met Broccoli          │ Japanese │ 35 min │ chicken         │
│  3/25       │ (Teriyaki Chicken with Broccoli)   │          │        │ asian           │
├─────────────┼────────────────────────────────────┼──────────┼────────┼─────────────────┤
│  Wednesday  │ Spaghetti Bolognese                │ Italian  │ 50 min │ pasta           │
│  3/26       │ (Classic Italian Pasta)            │          │        │ family-favorite │
├─────────────┼────────────────────────────────────┼──────────┼────────┼─────────────────┤
│  Thursday   │ Bloemkoolcurry met Kikkererwten    │ Indian   │ 40 min │ vegetarian      │
│  3/27       │ (Cauliflower Chickpea Curry)       │          │        │ vegan, curry    │
├─────────────┼────────────────────────────────────┼──────────┼────────┼─────────────────┤
│  Friday     │ Mici                               │ Romanian │ 30 min │ grilled         │
│  3/28       │ (Romanian Grilled Sausages)        │          │        │ meat            │
├─────────────┼────────────────────────────────────┼──────────┼────────┼─────────────────┤
│  Saturday   │ Lasagne Bolognese                  │ Italian  │ 80 min │ pasta           │
│  3/29       │ (Italian Baked Pasta)              │          │        │ baked           │
├─────────────┼────────────────────────────────────┼──────────┼────────┼─────────────────┤
│  Sunday     │ Sarmale                            │ Romanian │ 90 min │ traditional     │
│  3/30       │ (Romanian Cabbage Rolls)           │          │        │ meat            │
└─────────────┴────────────────────────────────────┴──────────┴────────┴─────────────────┘
```

## Weekly Highlights

### Cuisine Distribution
- 🇳🇱 Dutch: 1 meal (14%)
- 🇮🇹 Italian: 2 meals (29%)
- 🇷🇴 Romanian: 2 meals (29%)
- 🌏 Asian: 2 meals (28%) - Japanese, Indian

### Dietary Balance
- 🥩 Meat dishes: 5 meals (71%)
- 🥗 Vegetarian: 2 meals (29%)
- 🌱 Vegan: 1 meal (14%)

### Cook Time Profile
```
Weekday avg:  40 minutes
Weekend avg:  85 minutes
Overall avg:  51 minutes
```

### Time Distribution by Day
```
Mon ░░░░░░░░░░░░░░░ 35m (easy start)
Tue ░░░░░░░░░░░░░░░ 35m (quick)
Wed ░░░░░░░░░░░░░░░░░░░ 50m (moderate)
Thu ░░░░░░░░░░░░░░░░░░ 40m (easy)
Fri ░░░░░░░░░░░░░ 30m (fast!)
Sat ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 80m (project)
Sun ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 90m (tradition)
```

## Design Rationale

### Monday: Light Start
Vegetarian soup to ease into the week after weekend indulgence. Quick 35-minute prep.

### Tuesday-Thursday: Weeknight Rhythm
Balanced proteins and vegetables, all under 50 minutes. Thursday adds vegetarian variety.

### Friday: Fast & Flavorful
Quick 30-minute Romanian sausages to kick off the weekend without long cooking.

### Weekend: Project Meals
Saturday and Sunday allow time for elaborate dishes (lasagne, cabbage rolls) that reward the effort with family satisfaction.

## Usage

### Import to Database
```bash
cd server
npm run seed:mealplan
```

### API Access
```bash
# Get the plan
curl http://localhost:3001/api/plans/1 \
  -H "Authorization: Bearer <token>"

# Generate custom plan
curl -X POST http://localhost:3001/api/plans/generate \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "days": 7,
    "startDate": "2026-04-01",
    "cuisines": ["Italian", "Dutch"],
    "maxCookTime": 45
  }'
```

## Next Steps
1. ✅ Create sample meal plan JSON
2. ✅ Implement seed script
3. ✅ Build API endpoints
4. ✅ Add generation algorithm
5. ⏳ Frontend integration (Keaton)
6. ⏳ Shopping list generation
7. ⏳ Albert Heijn product mapping
8. ⏳ User preference learning
