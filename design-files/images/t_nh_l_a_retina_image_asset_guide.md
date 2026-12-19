# TỊNH LỤA — Image Asset & Placement Guide

All **67** editorial and product images across the 6 pages are exported as standalone image nodes in a separate grid on the right side of the canvas, ready for export and placement.

## 1. How to Export & Attach Images

1. **Export from Stitch Canvas**: Select any image node in the **Image Asset Grid** and use **Download (`Shift+D`)** or **Export (`Cmd/Ctrl+Shift+E`)**.
2. **Attach in Screen HTML**: All screen HTML files live under `screens/<screen-id>/<ScreenName>.html` and reference images using the relative path shown below:
   ```html
   <img src="../../images/retina_<asset_name>.jpg" alt="..." class="w-full h-full object-cover" />
   ```

---

## 2. Asset Inventory by Page

### Lookbook (`screens/tinh-lua-lookbook/TinhLuaLookbook.html`)

| Asset Name | File Path | HTML `src` |
| :--- | :--- | :--- |
| Lookbook — Hero Silk Drapery | `images/retina_hero_silk_drapery.jpg` | `../../images/retina_hero_silk_drapery.jpg` |
| Lookbook — Hero Slide 02 Silk Stream | `images/retina_hero_slide_02_silk_stream.jpg` | `../../images/retina_hero_slide_02_silk_stream.jpg` |
| Lookbook — Hero Slide 03 Silk Sculpt | `images/retina_hero_slide_03_silk_sculpt.jpg` | `../../images/retina_hero_slide_03_silk_sculpt.jpg` |
| Lookbook — Hero Slide 04 Silk Mist | `images/retina_hero_slide_04_silk_mist.jpg` | `../../images/retina_hero_slide_04_silk_mist.jpg` |
| Lookbook — Piece Suong Mai | `images/retina_piece_suong_mai.jpg` | `../../images/retina_piece_suong_mai.jpg` |
| Lookbook — Piece Tram | `images/retina_piece_tram.jpg` | `../../images/retina_piece_tram.jpg` |
| Lookbook — Piece Lang | `images/retina_piece_lang.jpg` | `../../images/retina_piece_lang.jpg` |
| Lookbook — Interlude Water Light | `images/retina_interlude_water_light.jpg` | `../../images/retina_interlude_water_light.jpg` |
| Lookbook — Lookbook Lux 01 Precision | `images/retina_lookbook_lux_01_precision.jpg` | `../../images/retina_lookbook_lux_01_precision.jpg` |
| Lookbook — Lookbook Lux 02 Sericin | `images/retina_lookbook_lux_02_sericin.jpg` | `../../images/retina_lookbook_lux_02_sericin.jpg` |
| Lookbook — Lookbook Lux 03 Botanical | `images/retina_lookbook_lux_03_botanical.jpg` | `../../images/retina_lookbook_lux_03_botanical.jpg` |
| Lookbook — Lookbook Lux 04 Finish | `images/retina_lookbook_lux_04_finish.jpg` | `../../images/retina_lookbook_lux_04_finish.jpg` |

### Heritage (`screens/tinh-lua-heritage/TinhLuaHeritage.html`)

| Asset Name | File Path | HTML `src` |
| :--- | :--- | :--- |
| Heritage — Story 1 Basalt Mulberry | `images/retina_story_1_basalt_mulberry.jpg` | `../../images/retina_story_1_basalt_mulberry.jpg` |
| Heritage — Story 2 BLAO Reeling | `images/retina_story_2_blao_reeling.jpg` | `../../images/retina_story_2_blao_reeling.jpg` |
| Heritage — Story 3 Living Heritage | `images/retina_story_3_living_heritage.jpg` | `../../images/retina_story_3_living_heritage.jpg` |
| Heritage — Heritage Cocoon Reeling | `images/retina_heritage_cocoon_reeling.jpg` | `../../images/retina_heritage_cocoon_reeling.jpg` |
| Heritage — Frame Wooden Loom | `images/retina_frame_wooden_loom.jpg` | `../../images/retina_frame_wooden_loom.jpg` |
| Heritage — Heritage Botanical Dye | `images/retina_heritage_botanical_dye.jpg` | `../../images/retina_heritage_botanical_dye.jpg` |
| Heritage — Frame Silk Texture | `images/retina_frame_silk_texture.jpg` | `../../images/retina_frame_silk_texture.jpg` |

### Silk Art (`screens/tinh-lua-silk-art/TinhLuaSilkArt.html`)

| Asset Name | File Path | HTML `src` |
| :--- | :--- | :--- |
| Silk Art — Art Collage Sheer Mist | `images/retina_art_collage_sheer_mist.jpg` | `../../images/retina_art_collage_sheer_mist.jpg` |
| Silk Art — Art Collage Botanical Vat | `images/retina_art_collage_botanical_vat.jpg` | `../../images/retina_art_collage_botanical_vat.jpg` |
| Silk Art — Art Collage Center | `images/retina_art_collage_center.jpg` | `../../images/retina_art_collage_center.jpg` |
| Silk Art — Art Collage Drape Detail | `images/retina_art_collage_drape_detail.jpg` | `../../images/retina_art_collage_drape_detail.jpg` |
| Silk Art — Art Collage Hand Loom Shuttle | `images/retina_art_collage_hand_loom_shuttle.jpg` | `../../images/retina_art_collage_hand_loom_shuttle.jpg` |
| Silk Art — Art Collage Layered Bolts | `images/retina_art_collage_layered_bolts.jpg` | `../../images/retina_art_collage_layered_bolts.jpg` |
| Silk Art — Art Plate 12 18 Momme | `images/retina_art_plate_12_18_momme.jpg` | `../../images/retina_art_plate_12_18_momme.jpg` |
| Silk Art — Art Plate 22 Momme | `images/retina_art_plate_22_momme.jpg` | `../../images/retina_art_plate_22_momme.jpg` |
| Silk Art — Art Silk Drape Study | `images/retina_art_silk_drape_study.jpg` | `../../images/retina_art_silk_drape_study.jpg` |

### Creations (`screens/tinh-lua-creations/TinhLuaCreations.html`)

| Asset Name | File Path | HTML `src` |
| :--- | :--- | :--- |
| Creations — Creation Suong Mai Drape | `images/retina_creation_suong_mai_drape.jpg` | `../../images/retina_creation_suong_mai_drape.jpg` |
| Creations — Creation Suong Mai Detail Weave | `images/retina_creation_suong_mai_detail_weave.jpg` | `../../images/retina_creation_suong_mai_detail_weave.jpg` |
| Creations — Creation Suong Mai Breeze | `images/retina_creation_suong_mai_breeze.jpg` | `../../images/retina_creation_suong_mai_breeze.jpg` |
| Creations — Creation Tram Main | `images/retina_creation_tram_main.jpg` | `../../images/retina_creation_tram_main.jpg` |
| Creations — Creation Tram Detail Sheen | `images/retina_creation_tram_detail_sheen.jpg` | `../../images/retina_creation_tram_detail_sheen.jpg` |
| Creations — Creation Tram Tea Finish | `images/retina_creation_tram_tea_finish.jpg` | `../../images/retina_creation_tram_tea_finish.jpg` |
| Creations — Creation Lang Main | `images/retina_creation_lang_main.jpg` | `../../images/retina_creation_lang_main.jpg` |
| Creations — Creation Lang Detail Slub | `images/retina_creation_lang_detail_slub.jpg` | `../../images/retina_creation_lang_detail_slub.jpg` |
| Creations — Creation Lang Fold | `images/retina_creation_lang_fold.jpg` | `../../images/retina_creation_lang_fold.jpg` |
| Creations — Creation Scarf Main | `images/retina_creation_scarf_main.jpg` | `../../images/retina_creation_scarf_main.jpg` |
| Creations — Creation Scarf Detail Hem | `images/retina_creation_scarf_detail_hem.jpg` | `../../images/retina_creation_scarf_detail_hem.jpg` |
| Creations — Creation Scarf Dispatch | `images/retina_creation_scarf_dispatch.jpg` | `../../images/retina_creation_scarf_dispatch.jpg` |
| Creations — Creation Gam Main | `images/retina_creation_gam_main.jpg` | `../../images/retina_creation_gam_main.jpg` |
| Creations — Creation Gam Detail | `images/retina_creation_gam_detail.jpg` | `../../images/retina_creation_gam_detail.jpg` |
| Creations — Creation Gam Bolt | `images/retina_creation_gam_bolt.jpg` | `../../images/retina_creation_gam_bolt.jpg` |
| Creations — Creation Crepe Main | `images/retina_creation_crepe_main.jpg` | `../../images/retina_creation_crepe_main.jpg` |
| Creations — Creation Crepe Grain | `images/retina_creation_crepe_grain.jpg` | `../../images/retina_creation_crepe_grain.jpg` |
| Creations — Creation Crepe Drape | `images/retina_creation_crepe_drape.jpg` | `../../images/retina_creation_crepe_drape.jpg` |
| Creations — Creation Cham Main | `images/retina_creation_cham_main.jpg` | `../../images/retina_creation_cham_main.jpg` |
| Creations — Creation Cham Weave | `images/retina_creation_cham_weave.jpg` | `../../images/retina_creation_cham_weave.jpg` |
| Creations — Creation Cham Dyed | `images/retina_creation_cham_dyed.jpg` | `../../images/retina_creation_cham_dyed.jpg` |
| Creations — Creation Archive Invitation | `images/retina_creation_archive_invitation.jpg` | `../../images/retina_creation_archive_invitation.jpg` |

### Craftsmanship (`screens/tinh-lua-craftsmanship/TinhLuaCraftsmanship.html`)

| Asset Name | File Path | HTML `src` |
| :--- | :--- | :--- |
| Craftsmanship — Craft Art 01 Origin | `images/retina_craft_art_01_origin.jpg` | `../../images/retina_craft_art_01_origin.jpg` |
| Craftsmanship — Craft Art 02 Origin | `images/retina_craft_art_02_origin.jpg` | `../../images/retina_craft_art_02_origin.jpg` |
| Craftsmanship — Craft Art 03 Origin | `images/retina_craft_art_03_origin.jpg` | `../../images/retina_craft_art_03_origin.jpg` |
| Craftsmanship — Craft Art 04 Origin | `images/retina_craft_art_04_origin.jpg` | `../../images/retina_craft_art_04_origin.jpg` |
| Craftsmanship — Craft Lux Spring Silk | `images/retina_craft_lux_spring_silk.jpg` | `../../images/retina_craft_lux_spring_silk.jpg` |
| Craftsmanship — Craft Lux Tea Silk | `images/retina_craft_lux_tea_silk.jpg` | `../../images/retina_craft_lux_tea_silk.jpg` |
| Craftsmanship — Craft Lux East West Loom | `images/retina_craft_lux_east_west_loom.jpg` | `../../images/retina_craft_lux_east_west_loom.jpg` |
| Craftsmanship — Craft Lux Global Bolts | `images/retina_craft_lux_global_bolts.jpg` | `../../images/retina_craft_lux_global_bolts.jpg` |
| Craftsmanship — Craft Identity Cocoon Grade | `images/retina_craft_identity_cocoon_grade.jpg` | `../../images/retina_craft_identity_cocoon_grade.jpg` |
| Craftsmanship — Craft Identity Double Twist | `images/retina_craft_identity_double_twist.jpg` | `../../images/retina_craft_identity_double_twist.jpg` |
| Craftsmanship — Craft Identity Natural Dye | `images/retina_craft_identity_natural_dye.jpg` | `../../images/retina_craft_identity_natural_dye.jpg` |
| Craftsmanship — Craft Identity Heirloom Care | `images/retina_craft_identity_heirloom_care.jpg` | `../../images/retina_craft_identity_heirloom_care.jpg` |

### Silk House (`screens/tinh-lua-house/TinhLuaHouse.html`)

| Asset Name | File Path | HTML `src` |
| :--- | :--- | :--- |
| Silk House — House Atelier Exterior | `images/retina_house_atelier_exterior.jpg` | `../../images/retina_house_atelier_exterior.jpg` |
| Silk House — House Fitting Salon | `images/retina_house_fitting_salon.jpg` | `../../images/retina_house_fitting_salon.jpg` |
| Silk House — House Archive Library | `images/retina_house_archive_library.jpg` | `../../images/retina_house_archive_library.jpg` |
| Silk House — House Tea Courtyard | `images/retina_house_tea_courtyard.jpg` | `../../images/retina_house_tea_courtyard.jpg` |
| Silk House — House Bespoke Tailoring | `images/retina_house_bespoke_tailoring.jpg` | `../../images/retina_house_bespoke_tailoring.jpg` |
| Silk House — House Loom Gallery | `images/retina_house_loom_gallery.jpg` | `../../images/retina_house_loom_gallery.jpg` |
| Silk House — House Mist Veranda | `images/retina_house_mist_veranda.jpg` | `../../images/retina_house_mist_veranda.jpg` |
| Silk House — House BLAO Facade | `images/retina_house_blao_facade.jpg` | `../../images/retina_house_blao_facade.jpg` |
