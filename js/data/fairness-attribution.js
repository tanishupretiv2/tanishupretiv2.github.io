const FAIRNESS_ATTRIBUTION_STUDY = {
  description: 'Identifying which features contribute to differences in model predictions between groups.',
  context: 'CSC2555 · Mathematical Foundations of Algorithmic Fairness · University of Toronto',
  collaborator: 'Zijun Meng and Yawen Xiao',
  intro: 'If a model gives one group lower scores on average, the size of the gap tells us little about what to investigate. Even a model that never sees race can use features that differ across groups. We traced the gap to individual inputs and tested whether changing how the model used those inputs reduced it.',
  technologies: ['Python', 'InterpretML', 'Explainable Boosting Machines', 'scikit-learn', 'SHAP', 'LIME'],
  skills: ['Explainable machine learning', 'Algorithmic fairness', 'Statistical modeling', 'Regression', 'Synthetic data design', 'Model evaluation', 'Bias mitigation'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/fairness-attribution/thumbnail.png', width: 1280, height: 620,
      alt: 'Two synthetic group distributions with the same mean and different spreads, alongside the nonlinear quadratic outcome contribution',
      caption: 'A visualization of the original 12,000-sample regression generator. Both groups have the same mean, but the wider distribution produces a larger average nonlinear contribution.',
    },
    {
      src: 'assets/projects/fairness-attribution/compas-comparison.png', width: 1544, height: 1281,
      alt: 'COMPAS feature-level disparity estimates from four methods',
      caption: 'All four methods ranked prior convictions first on COMPAS. Agreement is not ground-truth validation.',
    },
    {
      src: 'assets/projects/fairness-attribution/synthetic-recovery.png', width: 1492, height: 1281,
      alt: 'Four attribution methods compared with the known synthetic classification feature contributions',
      caption: 'The original synthetic classification comparison. The black reference markers show the planted contributions.',
    },
    {
      src: 'assets/projects/fairness-attribution/mitigation.png', width: 1718, height: 933,
      alt: 'Disparity reduction and predictive performance after feature removal and model refitting',
      caption: 'The team refitted the GAM after removing each method’s two highest-ranked features and measured the remaining score disparity and predictive performance.',
    },
    {
      src: 'assets/projects/fairness-attribution/shap-null-check.png', width: 820, height: 862,
      alt: 'SHAP and direct additive attribution agree when applied to the same Explainable Boosting Machine',
      caption: 'The original null check: interventional SHAP and direct attribution agree on the same additive classifier.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'My main responsibility was extending our fairness attribution framework from binary classification to continuous outcomes. I worked on the regression formulation, the Explainable Boosting Regressor auditor and a synthetic benchmark designed to compare the GAM decomposition with linear regression, SHAP and LIME.',
        'I also contributed to the project presentation by explaining the problem, the fairness measure and why a nonlinear model is useful for tracing group disparities. The original classification experiments were a shared research effort.',
      ],
      image: 0,
      fullWidth: true,
    },
    {
      heading: 'Breaking a prediction gap into pieces',
      paragraphs: [
        'Our model was a Generalized Additive Model (GAM), fitted using an Explainable Boosting Machine. Each feature has its own learned shape function, and the model adds their contributions to produce a score. The overall difference in mean scores between two groups is therefore the sum of the differences in mean feature contributions. We can calculate each term directly and check that the pieces reconstruct the total.',
        'For classification, the identity holds on the additive log-odds scale, not the probability or thresholded decision scale. With an identity-link regressor, the output is already additive in the target units, so my extension decomposes the actual difference in mean predicted outcomes.',
      ],
    },
    {
      heading: 'The difference a straight line misses',
      paragraphs: [
        'For the regression benchmark, the synthetic generator produced 12,000 observations with five deliberately designed features. One feature had exactly the same average value in both groups but a higher variance in one group. Its outcome effect followed the quadratic function 0.35(x² − 1). Even though the feature averages matched, its average contribution to the outcome did not.',
        'Recreating that experiment from the original generator gives a planted contribution of +0.432 target units for this feature. The linear regression attribution is effectively zero because it multiplies a coefficient by the difference in feature means. This is a structural limitation, not simply an issue of fitting a better linear model. The GAM approach can represent the curved relationship instead.',
      ],
    },
    {
      heading: 'Testing against real and synthetic data',
      paragraphs: [
        'The team evaluated classification on 6,172 COMPAS records with five input features, withholding race and COMPAS’s own risk flag from the fitted models. All four methods ranked prior convictions first. In the EBM, that feature accounted for about 65.5% of the absolute log-odds disparity contributions. The full decomposition summed to the measured score gap within floating-point error.',
        'Because COMPAS has no known feature-level attribution ground truth, we also used a separate 12,000-record synthetic classification benchmark where the true contributions were planted by design. The team compared GAM, SHAP, linear and LIME estimates against those values.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Measuring attribution accuracy',
      paragraphs: [
        'On the synthetic classification benchmark, the GAM decomposition had a mean absolute attribution error of 0.031, compared with 0.045 for SHAP, 0.102 for linear attribution and 0.132 for LIME. GAM and SHAP both identified the two largest contributors. These errors measure recovery of the synthetic data-generating contributions, not prediction accuracy.',
        'We also applied interventional SHAP to the same additive classifier. It reproduced our decomposition to machine precision, with a maximum disagreement of 3.3 × 10⁻¹⁶. That gave us a useful consistency check: the advantage of an additive model is that its contribution functions are available directly, not that SHAP is inherently inexact.',
      ],
      sequence: {
        label: 'Synthetic classification attribution error (lower is better)',
        unit: 'MAE',
        max: 0.15,
        values: [['GAM', 0.0313], ['SHAP', 0.0450], ['Linear', 0.1015], ['LIME', 0.1323]],
      },
      supplement: { label: 'Explore the original feature-level comparison', image: 2 },
    },
    {
      heading: 'Does acting on the explanation help?',
      paragraphs: [
        'We took each method’s two highest-ranked features, removed them and refitted the GAM. On the synthetic classification data, recommendations from GAM and SHAP matched the planted oracle and reduced the mean log-odds gap by 75.2%. Linear attribution and LIME selected a different second feature and reduced it by 59.4%.',
        'We measured predictive performance as well: AUC fell from 0.828 to 0.740 for the GAM and SHAP recommendations, versus 0.752 for the other pair. Removing a feature is not proof of causality or a guarantee of fairness, so refitting and measuring both outcomes was important.',
      ],
      sequence: {
        label: 'Reduction in mean log-odds disparity after refitting',
        unit: '%',
        max: 100,
        values: [['GAM / SHAP / oracle', 75.2], ['Linear / LIME', 59.4]],
      },
      supplement: { label: 'View the original mitigation experiment', image: 3 },
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The regression work changed how I think about model explanations. Feature importance, correlation with a protected attribute and contribution to a group prediction gap are different quantities. A feature can be highly predictive without carrying any disparity, or carry disparity through a nonlinear effect that a linear model cannot see.',
        'I learned to define the quantity being explained before choosing an attribution method, test against known synthetic truth, and evaluate the effect of an intervention after refitting rather than assuming a reduced feature contribution means a fairer model. Our decomposition describes a fitted model and audit population, not a causal relationship between a feature and an outcome.',
      ],
      supplement: { label: 'View the SHAP consistency check', image: 4 },
    },
  ],
  links: [],
};
