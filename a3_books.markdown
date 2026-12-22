---
layout: page
title: Books
permalink: /books/
nav: true
---

Here it's my readings over the last years.
The rating reflects my personal favorites.
Who knows, you may find here **a book that will change your mind!**

I am always hunting for great books (any topic!).
So, don't hesitate to **recommend me your favorites!**

---

## My favorites

{% assign years = "2025,2024,2023,2022,2021" | split: "," %}
{% include top_books.html years=years %}

---

## Everything I read

Three stars is an all-time favorite, no star means I got bored.
Some books appear in several years because I re-read them.

{% for year in years %}{% assign list = year | append: "_readings" %}
<details>
<summary>{{ year }} <span class="meta">{{ site.data[list] | size }} books</span></summary>
{% include table.html csv_file=list %}
</details>
{% endfor %}

<script src="/assets/js/tables.js"></script>
