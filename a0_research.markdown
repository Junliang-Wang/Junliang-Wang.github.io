---
layout: page
description: "I build quantum processors from single atoms in silicon. My research in plain words, and all my papers."
image: /assets/images/thumbs/hbt9.jpg
title: Research
permalink: /research/
nav: true
search_title: "Quantum computing research and papers | Junliang Wang"
---
I am an experimental scientist in quantum computing.
During my PhD in Grenoble, I made single electrons surf on sound waves.
Now, in Sydney, I build quantum processors from single atoms in silicon.

---

## Highlights

{% for p in site.data.publications %}{% if p.plain %}
<section class="highlight">
  <h3><a href="https://doi.org/{{ p.doi }}">{{ p.title }}</a></h3>
  <p>{{ p.plain }}</p>
  <p class="meta"><i>{{ p.journal }}</i>, {{ p.year }}</p>
</section>
{% endif %}{% endfor %}

---

## Under the microscope

<a class="wide" href="/nanofab/"><img src="/assets/images/nanofab/hbt8.webp" alt="Microscope image of a spider-shaped nanoelectronic device" loading="lazy"></a>

I made these devices in the clean room during my PhD. [See the nanofab gallery](/nanofab/).

---

## All papers

{% include papers.html %}

You can also find me on [Google Scholar]({{ site.scholar_url }}) and [ORCID](https://orcid.org/0000-0002-7164-1644).
