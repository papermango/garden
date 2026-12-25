---
title: Picking (and paying for) an AI model
permalink: picking-and-paying-for-an-ai-model
date: 2026-12-24
enableToc: true
tags:
  - AI
  - coding

---
Against my good sense and judgement, I have finally crumbled and started paying for AI. After a long period of shopping around, I ultimately went with OpenCode Go for two reasons:
- \$10/month is within my budget and my expected use. No use paying \$20 if I'm not trying to build whole apps from the ground up.
	- I'm surprised that nobody else has a \$10/month plan. Codex used to be \$8/month when it first came out, but that seems to be long gone.
- No inference provider lock-in. It's worth seeing what's out there, and OpenCode Go has a pretty wide list.

I've been using OpenCode Go for the last two days, and the learning process has felt like taking a baseball bat to my kneecaps. Turns out there's so many hard decisions to make before coming up with a process that works for you. So, I'm writing this article to put down my thoughts after the better part of two days' research.
## Shopping headaches
I'll start with why I waited so long. By no means am I opposed to the use of AI in software development[^1], but right now the tech world is oversaturated with people spitting out millions of lines of code that will never be read. I'm not trying to add to that pile, but I do want to get back into learning through side projects, and I don't have the time to hand-type all of my side project code. I have other things to do in life! (Nor is hand-typing every line representative of how modern software development works anymore, and the goal here is to advance my career, not learn a skill I'll rarely if ever use.)

[^1]: I am opposed to it for anything creative. You'll see no AI writing nor art from me here.

Once I was resolved to put my hard-earned cash for AI, though, I had work to do. I needed to decide *who* I'd buy from and *how* I'd buy. *How* is the easier question: either you pay a monthly subscription for a (often vague) monthly allowance, or you pay per token via an API key.

Paying per token would theoretically be cheaper and more flexible since it's pay-as-you-go, but it could easily backfire: a agent stuck in a loop can chew through hundreds of dollars, let alone the risk of leaking that API key. So I'd need spend limits. But reading pages of docs, trying to figure out how to set them, was giving me headaches. The only provider who made it explicitly clear was OpenCode, on which I was able to set a \$15 monthly limit.

This is where a monthly subscription is nice. No need to worry about limits or use. My problem for this option, though, is that from experience a \$20/month plan is overkill for me[^2]. I have an equivalent plan at work, and the only time I've ever hit a limit (at work!) was when I tried to push Fable to the edge on purpose.

[^2]: The American labs all seem to have agreed on \$20/month as their baseline plan for coding, since you can't access Sonnet/Opus-level models without spending that much. Google AI Pro was the most tempting, and Neon is the current AI bro hype cycle darling, but I have no need for the Google Workspace goodies bundled in it.

These two concerns got me to choose OpenCode Go almost by default. No other plan is comparable price-wise except for ChatGPT Go and Google AI Plus, and the general consensus is that they're not great for coding. I also liked that I wouldn't be locked into a particular company's models, but more on that to come.
## OpenCode Go

> [!NOTE] TL;DR
> I accidentally shilled OpenCode in this section. Feel free to skip ahead. TL;DR is that they're a good way to pay for models if you want flexibility in your toolchain.

OpenCode bills itself on being the premier open-source coding agent, and uses the word "open" a staggering amount on its website. So what does that mean?

OpenCode has two main products: the agent, and the inference provider. Both of these are "open" in different ways, and it's very unclear where the line is drawn between them. So I'll draw that line here.
### OpenCode: the agent
It's a harness. "Agent" as a term has already been diluted beyond recognition, so I'll be blunt here: this is a harness that you can code in. So it's a direct competitor to Claude Code, Codex, and the like. So how's it compare?

Claude Code is just better. This is to be expected: Anomaly (the company behind OpenCode) is a tiny seed-stage startup, while Anthropic operates at a level rivaling Arasaka. The amount of people working on Claude Code at Anthropic alone is probably five or ten times that of Anomaly's entire labor force.

OpenCode does get to claim that it's "open" in that Anomaly has [open-sourced](https://github.com/anomalyco/opencode) OpenCode under the MIT license, which earns a ton of respect in my book. Unfortunately it's still less intelligent, less performant, and less user-friendly than the competition. The TUI is kind of awkward and ugly to use, and the desktop app is a decent step up but far behind Claude Code's offering. The fact that OpenCode has a mobile and web client at all is a pleasant surprise. It's good, then, that this is not the product you actually pay for.
### OpenCode: the inference provider
*This* is how Anomaly makes money. If the OpenCode agent is a free computer, inference is the electric bill. You pay money to access AI models through OpenCode and track your usage and spending in OpenCode Console, their account dashboard. This part is obviously not open-sourced, but it's "open" in a few ways that are nice.

First is that it's open in the models you can pick. Pay-as-you-go gets you all the American models that matter, most of the Chinese ones, and a smattering of other models from random companies. OpenCode Go, the monthly subscription, strangely has a much smaller list, with the important Chinese models sticking around but the American ones absent.

Second is that it's open in where you can use it. You can plug OpenCode's inference into their harness, or you could use Claude Code, Codex, Hermes, Pi... the list goes on. Anthropic is the obvious comparison: pay for Claude, and you have to use Claude *everything* - it's a walled garden ecosystem. Other companies do this too, of course - Google wants you to use Drive, ChatGPT offers Codex - but none are as brazen and restrictive as Anthropic. It's a breath of fresh air that Anomaly makes no attempt to lock you in like this. In fact, it's a selling point that it's plug-and-play with other tools![^3]

[^3]: I immediately took advantage of this by plugging it into Codex. Since Codex and ChatGPT Work are merged into one app, this came with an unexpected benefit - I'm able to use my Go subscription to pay for chats as well.

Finally, it's surprisingly open in how you can use it too. You can pay OpenCode to provide inference, or you can get an API key from someone else and use OpenCode as the gateway. You can plug it into OpenCode, other harnesses, or even get an API key and run requests against your plan - this is something you usually pay extra for! Finally, they openly list their provided models, cost tables, and Zero Data Retention policies, and their dashboard gives you request-level breakdowns of your usage. Once again, you usually need to pay a lot more than $10 to get stuff like this.
### OpenCode: the bad part
Around this point, I realized I had just spent nine paragraphs glazing OpenCode. I don't mean to do that, so I'll critique it a little:

1) OpenCode the coding agent, as previously stated, kind of sucks compared to the competition. Being able to plug my subscription into Codex makes this a non-issue for me.
2) OpenCode is well documented but it's not beginner friendly at all. I spent way too long poring over the docs and pricing tables, trying to figure out what I'd be paying for.
3) OpenCode Go's focus on open-weight and/or internationally available models puts it in a really weird spot with American models. The only ones available are GPT Luna, Claude Haiku, Grok, and Muse Ember: pretty bad pickings.

[^4]: https://opencode.ai/data/ - DeepSeek absolutely RULES the usage leaderboards.

(3) is why I wanted to write this up to begin with. You get so much choice, but in the end, you realize most of it is not great.
## What model to choose
TL;DR use DeepSeek.[^4]

I should explain how I should got here. Now that I'm paying for Go, I have the challenge of making sure my \$10 goes to good use. In my experience building at work, this means two things:

- One, you need a frontier-level model for visioning, planning, and orchestration. This is your Opus, Neon, or Astra.
- Two, you need a cheap but *still capable* model to make the actual edits. This is your Sonnet, Helium, or Sol/Terra.

Note the exclusions here. Fable and models of its caliber (which afaik is just Carbon as far as publicly available goes) is entirely unnecessary if you are capable of giving the model any guidance or direction whatsoever.[^5] Haiku is also not here - build agents still need to be able to reason and think, and for some reason Haiku struggles mightily in this in my experience compared to Sonnet.

[^5]: And if your goal is to one-shot a project without any of your own thoughts... why?

I wanted to do a cost/price breakdown and figure out which models could fit these roles in OpenCode Go. The first challenge was OpenCode's [own website](https://opencode.ai/console/go):
![[Pasted image 20261224222316.png]]
For how transparent OpenCode is being, they present the data in the most unclear way I've seen. As it turns out, two things are being shown:
1) The bars and first data column show how many requests you get to make per 5 hours with that model, *assuming you only use that model.*
2) The second data column is even weirder: if you only use that model for a whole month, then the number isn't a limit: it's *how much that Go sub is worth in credits.* So using the \$10 Go sub exclusively with Luna is equivalent to paying \$15 a month.
To understand the reason for this diagram and these numbers being as jank as they are, there's a few important bits from OpenCode's own [docs page](https://opencode.ai/docs/console/go/):

> Each model’s [monthly limit](https://opencode.ai/console/go#limits) shows how much usage your plan covers **if you use only that model** over the month. For example, \$1.50 of usage on a model with a \$15 limit uses 10% of your monthly allowance. So does \$6 on a model with a $60 limit.

>With Go, the included monthly usage varies by model.
>
>For most models, we make this work through **bulk discounts and reserved GPU capacity.** We then pass those savings on to you as higher monthly usage.

Emphasis mine. OpenCode is buying in bulk to make the economics of the Go sub work out. Problem is, there's no reason for Anthropic or OpenAI to sell OpenCode bulk usage if they can just get people to pay them directly anyways. So, if you're a Go user and want to maximize your available credits, your choices are chiefly enforced by the volume discounts OpenCode has negotiated. The higher that monthly limit, the better.
### Cost breakdowns
I chose a representative set of models and had SubQ Savant[^6] work through the math. This is where we got after numerous revisions:

| Model                      | Assumed tokens/request (fresh / cached / out) | Cost/request | Go monthly usage | Go req / 5 hr | Go req / month |
| -------------------------- | --------------------------------------------: | -----------: | ---------------: | ------------: | -------------: |
| *Hy4 flash*                |                            410 / 71,300 / 310 |     $0.00033 |             $100 |        60,700 |          ~303K |
| *DeepSeek V4.1 Flash 1214* |                            410 / 71,300 / 310 |     $0.00046 |             $100 |        43,300 |          ~217K |
| *Muse Ember 1.1*           |                            620 / 71,400 / 300 |     $0.00029 |              $60 |        41,200 |          ~206K |
| GLM-5.3-Flash              |                          1,000 / 55,000 / 200 |     $0.00190 |              $60 |         6,320 |         ~31.6K |
| GPT-6 Luna                 |                          1,000 / 50,000 / 220 |     $0.00071 |              $15 |         4,230 |         ~21.1K |
| **GLM-5.3**                |                            700 / 52,000 / 150 |     $0.01516 |             $200 |         2,640 |         ~13.2K |
| Kimi K3.2 Flash            |                          1,050 / 76,500 / 300 |     $0.00113 |              $15 |         2,650 |         ~13.2K |
| **DeepSeek V4 Pro**        |                            750 / 82,000 / 290 |     $0.00287 |              $15 |         1,040 |          ~5.2K |
| **Kimi K3.1 Pro**          |                          1,050 / 76,500 / 300 |     $0.02040 |              $60 |           588 |          ~2.9K |

[^6]: Impressive model, but quite slow.

I've bolded the models that could be the orchestrator models, and italicized the models that could be the build subagents. DeepSeek is the only lab who got into both categories[^7].

Honestly, I thought this'd be a slam dunk for DeepSeek, but it's actually more complicated than that. DeepSeek v4.1 Flash is still the straightforwardly best build model, but Muse Ember gives it a good run for its money price-wise, and Hy4 is actually significantly cheaper, although it has basically no reputation to speak of from a quality standpoint. On the orchestrator side, it's even more confusing, and honestly pretty bad: if not for GLM-5.3 having an insane volume discount, there's not a whole lot on offer. DeepSeek V4 Pro is pretty expensive, Kimi K3.1 Pro is worse, and we don't have access to proven American models like Neon or Opus. If GLM-5.3 wasn't super cheap, DeepSeek V4 Pro is the only orchestrator model worth using.

There are three other models here that aren't marked as either option. An earlier version of this table actually had GPT-6 Luna in the running as an orchestrator, and GLM and Kimi's Flash offerings seem like they could actually do double duty with some careful setup and guardrails. I'll have to experiment with all three of these models to see how they could be used. If Luna or GLM-5.3 Flash are capable of more advanced tasks, those would fill in the midrange nicely between frontier-level and build-level models.

### Final recommendation
**GLM 5.3 for orchestration, DeepSeek v4.1 Flash for building.**

This is as of late Dec 2026; this very well could be outdated in a month! But that's the fun of keeping up with AI.

[^7]: These numbers are specifically their off-peak prices. Peak prices are double: these times are 7-10PM and 12-4AM CST, which I don't think I'll ever realistically bump into. If that's a worry, though, it does change the rec from DeepSeek v4.1 Flash to Muse Ember.
