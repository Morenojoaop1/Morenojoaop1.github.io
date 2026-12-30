---
layout: post
title: "Título do post"
description: "Uma ou duas frases que aparecem na lista do blog e na prévia ao compartilhar."
tags: [robótica educacional, Arduino]
math: false   # mude para true se for usar fórmulas
---

Parágrafo de abertura: diga logo de que trata o texto e por que importa.

## Um subtítulo

Texto com **negrito**, *itálico* e [um link](https://exemplo.com).

- item de lista
- outro item

> Uma citação ou uma observação em destaque.

### Código (útil para tutoriais de Arduino)

```cpp
void setup() {
  pinMode(13, OUTPUT);
}
void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}
```

### Imagem

Coloque o arquivo em `assets/img/` e use:

![Descrição da imagem para leitores que não a enxergam]({{ '/assets/img/figura.png' | relative_url }})

### Fórmulas (com `math: true` lá em cima)

Em linha: $$a^2 + b^2 = c^2$$. Em bloco, numa linha só sua:

$$\int_0^1 x^2\,dx = \frac{1}{3}$$

## Referências

SOBRENOME, N. *Título*. Local: Editora, ano.
