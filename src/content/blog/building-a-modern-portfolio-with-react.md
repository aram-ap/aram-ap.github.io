---
title: Building a modern portfolio with React
summary: A short tutorial on starting your first portfolio site with React, styled-components and Framer Motion.
date: 2025-07-28
tags: [Web development, React, Tutorial]
---

> This post describes the previous version of this site, built with React. The current site is built with Astro.


Constructing an effective portfolio is, frankly, non-negotiable if you're aiming to distinguish yourself in today's competitive landscape. If your work isn't visible, it's essentially invisible. React has emerged as a leading framework due to its adaptability and robust performance—qualities that make it particularly well-suited for portfolio development. In this walkthrough, I'll outline how to assemble a sleek, contemporary portfolio utilizing React, styled-components, and Framer Motion.


## Getting Started

First things first, let's set up our development environment quickly and painlessly:

```bash
npx create-react-app my-portfolio
cd my-portfolio
npm install styled-components framer-motion react-router-dom
```

Easy, right? Now we're ready to dive in.

## Project Structure

Having an organized project structure makes life a lot easier, trust me. Here's a solid starting point:

```
src/
  components/
    Navigation.jsx
    Hero.jsx
    ProjectCard.jsx
  pages/
    Home.jsx
    About.jsx
    Projects.jsx
    Contact.jsx
  styles/
    theme.js
    global.css
```

Keeping your code organized now will save you from headaches later (future you will be grateful).

## Styling with Styled Components

Styled-components make CSS more manageable by keeping your styling closely tied to your components:

```jsx
import styled from 'styled-components';

const Button = styled.button`
  background: ${props => props.theme.colors.primary};
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: ${props => props.theme.colors.primaryDark};
  }
`;
```

The best part? No more jumping between different CSS files hunting for styles.

## Adding Animations

Animations can seriously elevate your portfolio. Framer Motion makes this surprisingly simple:

```jsx
import { motion } from 'framer-motion';

const AnimatedCard = styled(motion.div)`
  background: white;
  padding: 20px;
  border-radius: 12px;
`;

// Example usage
<AnimatedCard
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Your content here
</AnimatedCard>
```

Animations aren't just flashy—they make your interactions feel polished and professional.

## Quick Best Practices

* **Performance**: React.memo and useMemo help keep your site snappy.
* **Accessibility**: Remember to use ARIA labels and test keyboard navigation (it matters).
* **SEO**: Meta tags and structured data help Google find your work easily.
* **Mobile First**: Always design your portfolio with mobile users in mind first.

## Deployment

Ready to share your portfolio with the world? Here's how to quickly deploy using GitHub Pages:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

A few clicks, and your portfolio goes live—no stress required.

## Conclusion

Ultimately, employing React, styled-components, and Framer Motion allows you to present your portfolio with both sophistication and technical prowess. It's vital to update your portfolio regularly, incorporating recent projects to maintain its relevance and ensure it continues to impress prospective employers or clients. 
