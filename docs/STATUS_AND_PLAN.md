# Top Shelf level inventory and plan

Four stages have five levels each. Finishing a stage opens the next one.

| City | Level | Orders | Largest required drink | Obstacles and special rules |
|---|---|---:|---|---|
| New York Nights | 1 | 5 | Mojito | Open table |
| New York Nights | 2 | 6 | Cosmopolitan | Cocktail shaker |
| New York Nights | 3 | 6 | Margarita | Ice bucket |
| New York Nights | 4 | 7 | Margarita | Lantern and shaker |
| New York Nights | 5 | 7 | Blue Hawaiian | Bucket, shaker, and lantern |
| Las Vegas Strip | 1 | 5 | Blue Hawaiian | Chips; High Roller ticket |
| Las Vegas Strip | 2 | 6 | Blue Hawaiian | Dice and chips; High Roller ticket |
| Las Vegas Strip | 3 | 5 | Piña Colada | Spinning roulette wheel; High Roller ticket |
| Las Vegas Strip | 4 | 6 | Piña Colada | Reverse-spinning wheel and chips; High Roller ticket |
| Las Vegas Strip | 5 | 6 | Mai Tai | Wheel, dice, and chips; High Roller ticket |
| Santa Monica Beach Bar | 1 | 5 | Blue Hawaiian | Golden Hour, gentle right breeze |
| Santa Monica Beach Bar | 2 | 6 | Piña Colada | Pier Pressure, left breeze and sunscreen |
| Santa Monica Beach Bar | 3 | 6 | Piña Colada | Changing Tides, lantern and four-slide reversals |
| Santa Monica Beach Bar | 4 | 6 | Mai Tai | Sunset Rush, two obstacles and variable gusts every four slides |
| Santa Monica Beach Bar | 5 | 7 | Mai Tai | Last Call on the Pier, three obstacles and gusts every three slides |
| Hawaiian Tiki Bar | 1 | 5 | Mai Tai | Aloha Hour, two coconuts and Island Fever |
| Hawaiian Tiki Bar | 2 | 6 | Mai Tai | Tiki Trouble, one bumper switching every three launches |
| Hawaiian Tiki Bar | 3 | 6 | Mai Tai | Rumbling Mountain, eruption every eight launches |
| Hawaiian Tiki Bar | 4 | 7 | Mai Tai | Island Inferno, one bumper and eruption every six launches |
| Hawaiian Tiki Bar | 5 | 7 | Scorpion Bowl | The Big Kahuna, alternating bumpers, six-slide eruptions and four shakes |

## Hawaiian Tiki Bar

Use [local practice](http://127.0.0.1:8765/?practice=hawaii) to select levels 1–5.
In normal play, finish Santa Monica to unlock Hawaii.

Island Fever counts merges between launches, including those caused by an eruption.
Two, three, four and five merges pay a total of 100, 250, 500 and 1,000 extra coins
respectively. Each step pays the difference immediately. Shake ends the chain.
When the eruption counter shows 1, the next launch pushes nearby glasses outward.
The illuminated tiki gives a stronger rebound. The finale requires two Mai Tais
to merge into a Scorpion Bowl. The Golden Pineapple remains deferred.

Hawaii uses a 32-bar theme at 96 BPM. Each 80-second loop has two melodic
sections. Aloha Hour starts with nylon strings, bass and surf. Tiki Trouble adds
sliding guitar and woodblock. Rumbling Mountain adds low drums. Island Inferno
adds quicker strums and shaker. The Big Kahuna adds drum fills and doubled melody.
The drum roll plays as the eruption counter reaches one and follows the sound
effects switch. A synthesised arrangement covers loading or missing samples.
See [sample credits](../assets/audio/CREDITS.md) for instrument sources.

The coconut,
tiki, volcano and torch share a transparent sprite sheet. The game adds glowing
eyes, torchlight, smoke and eruption effects over the illustrations.

## Santa Monica

The wind applies from release until first contact. Each shot keeps its original
forecast. The guide assumes stationary targets and stops at first contact on
levels 1–3. Levels 4–5 show the first 80% of the predicted flight time.

From level 2, the wave appears for three launches out of every eight. Pass the
centre of a glass through it before contact. A splash confirms the catch. The
turquoise ring and “Merge a ringed drink” prompt identify the next step.
Merging it doubles the next order, including an order made by that merge.
The “2× NEXT ORDER” badge stays visible until service and the ticket shows
the doubled value. An immediate serve shows the bonus in the payout banner.
Bonuses do not stack. Shake leaves earned rings intact.

Localhost accepts `?practice=santa` for all five levels without saving. GitHub
Pages ignores both practice and unlock shortcuts. The backdrop progresses
from afternoon to moonlight. Canvas draws the scenery and sunscreen, and Web Audio
plays the surf theme. The lantern uses existing artwork.

## Verification and next steps

Edge checks covered all 20 levels with controlled merges, payouts, progression,
the practice menu and a double payout. An automated player using regular deals
cleared 24 of 25 Santa Monica runs. The one loss was on level 5. Check wind
readability, sound and difficulty with human players on a phone before tuning.

The automated player cleared 25 of 25 Hawaii runs with regular deals. Check
the difficulty on a phone, especially the finale. New Orleans Jazz Club and
coin purchases remain open for design.
