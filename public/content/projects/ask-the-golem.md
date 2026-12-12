Ask The Golem is a user study with the Furhat robot on how a mythological metaphor affects people's self-disclosure to emotional support robots.

Human-like and animal-like companion robots have been criticised for inviting over-trust, reliance and manipulation, and alternative design paradigms have been sought (Hassenzahl et al., 2020; Alves-Oliveira et al., 2021). We looked for an alternative in the Golem, a creature of clay that can think and talk, and a myth that carries both the enchantment and the risk of autonomous systems.

**Research question:** how does framing a companion robot through a mythological metaphor affect people's self-disclosure, perceived trust and perceived intrusiveness?

**Hypotheses:**

- **H1a:** Perceived trust will differ between conditions.
- **H1b:** Perceived intrusiveness will differ between conditions.
- **H2a:** The length of self-disclosure will differ between conditions.
- **H2b:** The depth of self-disclosure will differ between conditions.

## Study Design

A between-subjects study with 8 participants, 4 in each condition. Face, listening behaviour, language model and questions were the same in both.

- **Golem condition:** introduced by the researcher as a mystical creature made of clay which can think and talk to human, with a purple breathing light, a cloth head covering, a summoning ritual and a calm, slow voice (Trovato et al., 2018).
- **Control condition:** introduces itself as a companion robot, with a white breathing light and a normal voice.

![Study design](../media/projects/10_golem/study_design.png)

The robot asked three questions, moving from everyday facts to personal experiences to emotional reflection (Laban et al., 2024). After each, Gemini phrased two follow-ups in a fixed direction, with a generic fallback question if it failed.

We measured self-disclosure (word count, and depth coded on a 3-level scale (Barak & Gluck-Ofri, 2007) by one human and one LLM coder, Claude, with quadratic-weighted κ = 0.67), trust (MDMT v2, sincerity and benevolence; Malle & Ullman, 2021) and intrusiveness (Fadhil et al., 2018).

## Interaction

The summoning:

<iframe class="video-embed" src="https://drive.google.com/file/d/13W4uVSNz1nMavLLg70Rgzv3Z1nPjqkre/preview" title="Golem summoning the participant" allow="autoplay; fullscreen" allowfullscreen></iframe>

Part of a conversation:

<iframe class="video-embed" src="https://drive.google.com/file/d/1zN7aitIqXOW6VL2ywiMTjGrtgG6Q_lrY/preview" title="Conversation with the robot" allow="autoplay; fullscreen" allowfullscreen></iframe>

## Results

### Manipulation check

A Mann-Whitney U test found no significant difference in perceived mysticism (1–7) between Control (M = 3.50, SD = 1.00) and Golem (M = 4.75, SD = 2.06), W = 5, p = .429. Medians were 3.00 and 4.50. Two of four Golem participants described the robot as "mysterious", compared with none in Control.

![Perceived mysticism](../media/projects/10_golem/result_mysticism.png)

### Trust and intrusiveness

| Measure | Control M (SD) | Golem M (SD) | W | p |
| --- | --- | --- | --- | --- |
| Trust (0–7) | 4.59 (0.99), n = 4 | 5.00 (1.35), n = 3 | 4 | .629 |
| Intrusiveness I1 (1–7) | 4.25 (0.96) | 5.00 (0.00) | 4 | .429 |
| Too personal (exploratory) | 3.50 (1.73) | 4.75 (0.96) | 5 | .514 |
| Pressure to share (exploratory) | 4.00 (1.63) | 3.25 (1.71) | 10 | .686 |

We ran Mann–Whitney U tests on each measure with Holm correction for both trust and intrusiveness I1. "Does Not Fit" answers were excluded, and benevolence required at least 3 valid items.

![Trust and intrusiveness](../media/projects/10_golem/result_trust_intrusiveness.png)

### Self-disclosure length and depth

Depth was coded on all 71 answers by two coders blind to condition, one human and one LLM (Claude): 80.3% agreement, Cohen's κ = 0.59.

| Measure | Control M (SD) | Golem M (SD) | W | p |
| --- | --- | --- | --- | --- |
| Words per answer | 29.3 (16.2) | 25.4 (8.4) | 10 | .686 |
| Depth (1–3) | 2.00 (0.27) | 1.92 (0.42) | 8.5 | .971 |

The differences were also not significant for all answers (length: W = 9, p = .886; depth: W = 14.5, p = .086) or after excluding generic follow-ups (depth: W = 13, p = .257).

![Word count per answer](../media/projects/10_golem/result_word_count_depth.png)

## Discussion and Conclusion

- Similar topics disclosed: mainly worries about studies, thesis work or job seeking (3 of 4 participants in each), plus leisure topics such as sport, games and films.
- No hypothesis supported, but as observed in the descriptive trend: participants trusted the Golem robot slightly more and felt less pressure to share, but rated it as more intrusive, disclosed less and more shallow.
- Methodological implication: part of the lower disclosure likely came from technical issues.
  - Fallback questions appeared 8 times in Golem but only once in control.
  - The disclosure depth and length difference were smallest for first answers and narrowed when answers after the generic question were excluded.
  - 3 participants who were not heard or were interrupted trusted the robot less and gave much shorter answers, one described it as "intrusive" and "hectic".
- Limitations:
  - Considered a pilot for main study (if any).
  - The effect of technical issues can't be separated from the manipulation.
  - The framing manipulation may also not be effective enough.

## What We Would Do Differently

- Larger sample, making sure the statistical power given a medium effect size.
- Less variations in conversation in between both conditions and participants.
  - Better fallback solution, making the follow-up generation reliable.
  - Including confounding variables as covariates in analysis.
- Given that we're exploring a new manipulation (less validated in academia), we should make sure the manipulation effective before the main study.

## Group Cooperation
Group members (equal contribution): Yue Zhu, Yuewei He, Yakun Zhang, Hengxiao Liu

Yue Zhu: Study concept and design, experiment protocol, system architecturing, data logging module, participant recruitment, self-disclosure depth analysis and result interpretation

Yuewei He: Robot design and implementation: Furhat face behaviour, distance-based interaction flow (summoning, waking, sleeping); word-count analysis

Yakun Zhang: Vision perception and debugging, questionnaire development and measure selection, scoring and analysis, preparation and interpretation of questionnaire results

Hengxiao Liu: translation from LLM output to Furhat commands; experiment question list; self-disclosure depth coding

## Code Repo

Robot demo: https://github.com/yukistillalive/dd2413-furhat-demo

Data analysis: https://github.com/yukistillalive/dd2413-project-data-analysis

## References

- Alves-Oliveira, P., Lupetti, M. L., Luria, M., Löffler, D., Gamboa, M., Albaugh, L., ... & Lockton, D. (2021). Collection of metaphors for human-robot interaction. In *Proceedings of the 2021 ACM Designing Interactive Systems Conference* (pp. 1366–1379).
- Barak, A., & Gluck-Ofri, O. (2007). Degree and reciprocity of self-disclosure in online forums. *CyberPsychology & Behavior, 10*(3), 407–417.
- Fadhil, A., Schiavo, G., Wang, Y., & Yilma, B. A. (2018). The effect of emojis when interacting with conversational interface assisted health coaching system. In *Proceedings of the 12th EAI International Conference on Pervasive Computing Technologies for Healthcare* (pp. 378–383).
- Hassenzahl, M., Borchers, J., Boll, S., Pütten, A. R. V. D., & Wulf, V. (2020). Otherware: How to best interact with autonomous systems. *Interactions, 28*(1), 54–57.
- Laban, G., Kappas, A., Morrison, V., et al. (2024). Building long-term human–robot relationships: Examining disclosure, perception and well-being across time. *International Journal of Social Robotics, 16*, 1–27. https://doi.org/10.1007/s12369-023-01076-z
- Malle, B. F., & Ullman, D. (2021). A multidimensional conception and measure of human-robot trust. In *Trust in human-robot interaction* (pp. 3–25). Academic Press.
- Trovato, G., Lucho, C., Huerta-Mercado, A., & Cuellar, F. (2018). Design strategies for representing the divine in robots. In *Companion of the 2018 ACM/IEEE International Conference on Human-Robot Interaction* (pp. 29–35).
