---
template: research.html
tone: deep
heading: Research
sections: {oversight: Agent monitoring, interpretability: Interpretability and governance, papers: Papers, richards: Richards curve}
---

<section class="band tone-deep" id="papers">
<div class="wrap">
<h2 class="h2">Papers</h2>

<article class="paper" id="bats">
<div>
<p class="meta">Journal article, June 2026</p>
<h3 class="paper-t">Role of ecosystem services by bats in crop pest management: modeling, analysis and simulation</h3>
<p class="links"><a href="https://lhscientificpublishing.com/index.php/DNC/article/view/1441" target="_blank" rel="noopener">Read the article</a><a href="https://doi.org/10.5890/DNC.2026.06.007" target="_blank" rel="noopener">DOI 10.5890/DNC.2026.06.007</a></p>
</div>
<div>
<p>We built a nonlinear system of differential equations for how bats, crops and insect pests interact, studied when the system is stable, and checked the results with numerical simulations.</p>
<p>The model shows that when bats are present alongside crops and pests, the system settles into a stable state, which supports the idea of bats as natural pest control that protects crop yield.</p>
<p class="cite">Medha Kumari, Abhinav Tandon, Vaishnudebi Dutta, <strong>Mukul Namagiri</strong>. <em>Discontinuity, Nonlinearity, and Complexity</em>, 15(2), 223–240, 2026.</p>
</div>
</article>

<article class="paper" id="smote">
<div>
<p class="meta">Paper, December 2023</p>
<h3 class="paper-t">Synthetic minority oversampling using a multivariate Gaussian distribution</h3>
<p class="links"><a href="../assets/smote-multivariate-gaussian.pdf">Read the paper (PDF)</a></p>
</div>
<div>
<p>Highly imbalanced data, from fraudulent transactions to medical datasets, pushes learning algorithms towards a model biased to the majority class.</p>
<p>This is a new SMOTE strategy. <em>k</em> nearest neighbours are picked from the minority class and fitted to a multivariate Gaussian distribution, which generates synthetic points in the high-probability regions.</p>
</div>
<figure class="chart-fig">
<!-- smote.svg -->
<figcaption>Illustration of the method. Instead of interpolating on straight lines between neighbours, the nearest minority neighbours are fitted with a multivariate Gaussian, and new samples are drawn from its high-probability region.</figcaption>
</figure>
</article>
</div>
</section>

<section class="band" id="richards">
<div class="wrap">
<div class="split">
<h2 class="h2">Logistic regression with the Richards curve</h2>
<div class="intro">
<p>I replaced the standard sigmoid link in logistic regression with a member of the Richards family of curves, so the model can fit a wider range of data distributions.</p>
<p>The added shape parameter <em>m</em> controls the curve’s steepness, symmetry and inflection point. The model can learn transitions that are early, late, sharp or gradual instead of forcing them to be symmetric.</p>
</div>
</div>
<div class="richards">
<figure class="chart-fig">
<!-- richards.svg -->
<figcaption>The same linear predictor with three values of <em>m</em>. At <em>m</em> = 1 the Richards curve is the ordinary logistic sigmoid; other values move the inflection point and make the transition asymmetric.</figcaption>
</figure>
<div class="eq" role="img" aria-label="P of y equals 1 given x equals 1 plus e to the minus a plus the sum of b i x i, all raised to minus 1 over m">
<span>P(<i>y</i> = 1 | <i>x</i>) =</span> <span>[ 1 + exp( −( <i>a</i> + Σ <i>b</i><sub>i</sub><i>x</i><sub>i</sub> ) ) ]<sup>−1/<i>m</i></sup></span>
</div>
</div>
<div class="cols cols-3">
<div class="col"><h3 class="col-t">Advantages</h3><p>It models asymmetric or differently shaped transitions, and captures nuanced distributions in complex scenarios.</p></div>
<div class="col"><h3 class="col-t">Implementation</h3><p>Grid search and gradient descent optimise <em>m</em> alongside the usual coefficients. The effect of <em>m</em> on predictions helps explain the model’s decisions.</p></div>
<div class="col"><h3 class="col-t">Applications</h3><p>Biological and economic models: population dynamics, and asymmetric growth or decline.</p></div>
</div>
</div>
</section>
