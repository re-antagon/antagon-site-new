---
description: "Кастомные рецепты крафта ванильных предметов на сервере Re:Antagon."
---

# Кастомные крафты ванильных предметов

На сервере добавлены дополнительные рецепты крафта для некоторых стандартных предметов, чтобы упростить их получение и сделать геймплей более удобным.

## Чёрный краситель

Чёрный краситель можно скрафтить из обычного или древесного угля.

<CraftingRecipe 
  input1="coal;charcoal" 
  output="black_dye" 
  output_count="1" 
  shapeless="true"
/>

## Мицелий

Для создания 2 блоков мицелия требуется 2 любых земляных блока, 1 красный гриб и 1 коричневый гриб.

<CraftingRecipe 
  input1="dirt;grass_block;podzol;coarse_dirt;mycelium;rooted_dirt;moss_block;mud;muddy_mangrove_roots" 
  input2="dirt;grass_block;podzol;coarse_dirt;mycelium;rooted_dirt;moss_block;mud;muddy_mangrove_roots"
  input3="red_mushroom" 
  input4="brown_mushroom" 
  output="mycelium" 
  output_count="2" 
  shapeless="true"
/>

## Раздатчик

Раздатчик можно скрафтить из лука и выбрасывателя.

<CraftingRecipe 
  input1="bow" 
  input2="dropper"
  output="dispenser" 
  shapeless="true"
/>

## Нитки

Нитки можно скрафтить из шерсти.

<CraftingRecipe 
  input1="white_wool;orange_wool;magenta_wool;light_blue_wool;yellow_wool;lime_wool;pink_wool;gray_wool;light_gray_wool;cyan_wool;purple_wool;blue_wool;brown_wool;green_wool;red_wool;black_wool" 
  output="string" 
  output_count="3"
  shapeless="true"
/>

## Бутылочка с медом

Бутылочки с медом можно скрафтить из пчелиных сот и пузырька

<CraftingRecipe 
  input1="glass_bottle" 
  input2="honeycomb"
  input3="honeycomb"
  input4="honeycomb"
  input5="honeycomb"
  output="honey_bottle" 
  shapeless="true"
/>