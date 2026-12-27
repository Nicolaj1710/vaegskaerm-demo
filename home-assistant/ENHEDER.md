# Enheder

Alt er frivilligt. Mangler en enhed, viser kortet en streg eller gemmer delen.

Nogle dele bruger mange enheder fra den samme integration. Dem skriver du ikke én for én. Du skriver kun **begyndelsen** af navnet, og kortet finder selv resten. Hedder din enhed `sensor.vaskemaskine_operation_state`, er begyndelsen `vaskemaskine`. Har enhederne fra samme maskine to forskellige begyndelser, kan du skrive begge: `vaskemaskine: [vaskemaskine, bryggers_vaskemaskine]`.

Passer et enkelt navn ikke, kan du rette det under `enheder`. Til venstre står navnet, som det står i listerne her, med maskinens faste navn foran. Til højre står din egen enhed:

```yaml
enheder:
  select.opvasker_power_state: select.min_opvasker_taend
  binary_sensor.vaskemaskine_door: binary_sensor.min_vaskemaskine_laage
```

De faste navne er `vaskemaskine`, `toerretumbler`, `opvasker`, `ovn`, `dampovn`, `airfryer`, `ladeboks`, `bil` (VAG Connect) og `cc` (Connected Cars).

## Forsiden

| Felt | Slags enhed | Bemærk |
| --- | --- | --- |
| `vejr` | `weather` | Skal kunne give en udsigt for flere dage. Vinden regnes om til m/s. |
| `familie.personer[].enhed` | `person` | Tæller som hjemme, når den viser `home`. |
| `kalendere`, `foedselsdage`, `helligdage` | `calendar` | |
| `rum[].lys` | `light` eller `switch` | |
| `porte[].enhed` | `cover` | Et tryk åbner og lukker med det samme. |
| `kameraer[].enhed` | `camera` | `person` og `bil` er `binary_sensor`, som er `on`, når noget ses. |
| `stroem.pris` | `sensor` | Priserne læses fra attributten `prices` (Strømligning) eller `raw_today` og `raw_tomorrow` (Energi Data Service og Nord Pool fra HACS). |
| `stroem.pris_i_morgen` | `binary_sensor` | Kun Strømligning, som har morgendagens priser her. |
| `stroem.koeb`, `salg`, `sol`, `ladeboks` | `sensor` i W eller kW | Har du én måler, der bliver negativ ved salg, så nøjes med `koeb`. |
| `stroem.co2` | `sensor` | g/kWh, fx fra Electricity Maps. |
| `musik[].enhed` | `media_player` | |
| `stoevsuger` | `vacuum` | |
| `beskeder[].enhed` | alt | Vises, når enheden er `on`, eller når den er det, du skriver i `tilstand`. |

## Elbil

Med **VAG Connect** (`vag_connect`) og **Connected Cars** (`connectedcars_io`) er begyndelsen af navnene nok. Listen er lavet med Home Assistant på dansk, så enhederne har danske navne. Er dine på engelsk, så brug felterne herunder i stedet.

| Felt | Hvad den skal vise |
| --- | --- |
| `batteri` | % |
| `raekkevidde` | km |
| `maal` | Lademål i %. Må også være et tal, fx `80`. |
| `kapacitet` | Batteriets størrelse i kWh. Må også være et tal, fx `77`. |
| `stik` | `on`, når kablet sidder i |
| `lader` | `on`, når bilen lader |
| `effekt` | kW lige nu |
| `resttid` | Minutter til målet |
| `laas` | En `lock`, eller en `binary_sensor`, hvor `on` betyder ulåst |
| `placering` | `device_tracker` |
| `kilometer` | km |
| `opdateret` | Tidspunkt for seneste data |
| `billede` | Fx `/local/bil.png`. Set fra siden, med fronten mod højre og gennemsigtig baggrund. |
| `hjem` | Din egen adresse, som den står i Connected Cars. Så skriver kortet Hjem i stedet. |
| `faser` | `1` eller `3` |
| `ladet_i_dag`, `ladet_maaned`, `ladet_aar` | kWh |
| `kroner_i_dag`, `kroner_maaned`, `kroner_aar` | kr |

VAG Connect: `12v_batteri`, `12v_batteriets_ladning`, `12v_batteriets_temperatur`, `12v_batteriets_tilstand`, `aktive_advarselslamper`, `antal_udstyr`, `batterikapacitet_energi`, `batteriniveau`, `batteripleje_lademal`, `batterispaending`, `batterisundhed_state_of_health`, `cellespaending_maks`, `cellespaending_min`, `data_foraeldet`, `dore_last`, `elektrisk_raekkevidde`, `forbindelsesstatus`, `front_right`, `hv_batteriets_kolevaeskeventil_1`, `hv_batteriets_kolevaeskeventil_2`, `hv_batteriets_strom`, `hv_batteritemperatur_maks`, `hv_batteritemperatur_min`, `hv_kolevaeskepumpens_flow`, `hv_kolevaesketemperatur`, `kilometerstand`, `klima_forventet_tid`, `klimaanlaeg_aktivt`, `klimaanlaeg_uden_ekstern_strom`, `koretoj_sidst_rapporteret`, `koretojsstatus`, `ladeeffekt`, `ladekabel_tilsluttet`, `lademal`, `ladestatus`, `maltemperatur`, `motoreffekt`, `opdater_data`, `oplader_i_ojeblikket`, `placering`, `raekkevidde`, `resterende_ladetid`, `seneste_opdatering`, `service_om`, `servicedato`, `side_right`, `spejlvarme`, `udendors_luftfugtighed`, `udetemperatur`, `udvendig_farve`.

Connected Cars: `charging`, `driverscore`, `evbatterycapacity`, `evbatteryhealth`, `evchargepercentage`, `evefficiency`, `evhvbatttemp`, `geolocation`, `health`, `lampbrake_fluid`, `lampbrake_pad`, `lampcoolant`, `lampwipers`, `lasttrip`, `mileage_latest_month`, `mileage_latest_year`, `odometer`, `range`, `speed`.

### Ladeboks (OCPP)

Skriv begyndelsen af navnene i `ladeboks`, fx `ladeboks: charger`.

| Enhed | Hvad den viser eller gør |
| --- | --- |
| `switch.…_charge_control` | Opladning til og fra |
| `sensor.…_current_import` | Strøm pr. fase i A |
| `sensor.…_energy_session` | kWh i denne opladning |
| `number.…_maximum_current` | Ladestrøm i A |
| `sensor.…_power_active_import` | Effekt i kW |
| `sensor.…_status_connector` | Tilstand: Available, Preparing, Charging, SuspendedEV, SuspendedEVSE, Finishing, Faulted |
| `sensor.…_time_session` | Minutter i denne opladning |

### Ladeplan

Vinduet kan vise og styre din egen smarte opladning. Du laver selv hjælperne og den automatisering, der bruger dem.

| Felt | Enhed | Hvad den gør |
| --- | --- | --- |
| `smart` | `input_boolean` | Smart opladning til og fra |
| `klar_kl` | `input_datetime` | Hvornår bilen skal være klar |
| `styring` | `input_select` | Med valgene `Automatisk`, `Lad nu` og `Stop` |
| `ladeplan` | `sensor` | Planen ligger i attributten `plan`: |

```yaml
plan:
  need_kwh: 26.2        # det, bilen mangler
  slots:                # de valgte tidspunkter
    - "2026-01-15T01:45:00+01:00"
    - "2026-01-15T02:00:00+01:00"
  slot_min: 15          # hvor længe hvert tidspunkt varer
  minutes: 30           # tid i alt
  avg: 0.24             # gennemsnitspris, kr/kWh
  cost: 7               # pris i alt, kr
  enough: true          # false, hvis bilen ikke når det
```

## Hvidevarer (Home Connect Local)

### Vaskemaskine

| Enhed | Hvad den viser eller gør |
| --- | --- |
| `button.…_abort` | Stop |
| `sensor.…_active_program` | Det program, der kører |
| `binary_sensor.…_door` | on, når lågen er åben |
| `binary_sensor.…_drum_clean_reminder` | on, når tromlen skal renses |
| `sensor.…_energy_forecast` | Forventet strøm i % |
| `sensor.…_estimated_total_program_time` | Tid i alt |
| `sensor.…_finish_in` | Udskudt: tid til færdig |
| `select.…_i_dos_1_level` | i-DOS 1, mængde |
| `binary_sensor.…_i_dos_1_low` | on, når i-DOS 1 skal fyldes |
| `select.…_i_dos_2_level` | i-DOS 2, mængde |
| `binary_sensor.…_i_dos_2_low` | on, når i-DOS 2 skal fyldes |
| `sensor.…_operation_state` | Tilstand: inactive, ready, run, pause, finished m.fl. |
| `button.…_pause` | Pause |
| `button.…_poweroff` | Sluk |
| `switch.…_prewash` | Forvask |
| `sensor.…_process_phase` | Hvor i programmet den er |
| `binary_sensor.…_program_finished` | on, når programmet er færdigt |
| `sensor.…_program_progress` | Hvor langt programmet er, i % |
| `sensor.…_remaining_program_time` | Tid tilbage |
| `button.…_resume` | Fortsæt |
| `select.…_selected_program` | Valg af program |
| `select.…_spin_speed` | Centrifugering |
| `sensor.…_spin_speed` | Centrifugering |
| `button.…_start` | Start |
| `select.…_vario_perfect` | VarioPerfect |
| `select.…_washing_temperature` | Temperatur |
| `sensor.…_water_forecast` | Forventet vand i % |

### Tørretumbler

| Enhed | Hvad den viser eller gør |
| --- | --- |
| `button.…_abort` | Stop |
| `sensor.…_active_program` | Det program, der kører |
| `binary_sensor.…_care_cycle_recommended` | on, når tumbleren skal plejes |
| `switch.…_child_lock` | Børnesikring |
| `binary_sensor.…_condensate_container` | on, når beholderen skal tømmes |
| `binary_sensor.…_door` | on, når lågen er åben |
| `select.…_drying_target` | Tørhedsgrad |
| `number.…_duration` | Varighed i sekunder |
| `sensor.…_estimated_total_program_time` | Tid i alt |
| `sensor.…_finish_in` | Udskudt: tid til færdig |
| `switch.…_gentle` | Skånsom |
| `binary_sensor.…_lint_filter` | on, når fnugfiltret skal renses |
| `sensor.…_operation_state` | Tilstand: inactive, ready, run, pause, finished m.fl. |
| `button.…_pause` | Pause |
| `select.…_power_state` | Tænd og sluk |
| `sensor.…_process_phase` | Hvor i programmet den er |
| `binary_sensor.…_program_finished` | on, når programmet er færdigt |
| `sensor.…_program_progress` | Hvor langt programmet er, i % |
| `sensor.…_remaining_program_time` | Tid tilbage |
| `button.…_resume` | Fortsæt |
| `select.…_selected_program` | Valg af program |
| `select.…_spin_speed_before_drying` | Centrifugering før tørring |
| `button.…_start` | Start |
| `select.…_wrinkle_guard` | Krølfri |

### Opvasker

| Enhed | Hvad den viser eller gør |
| --- | --- |
| `button.…_abort` | Stop |
| `sensor.…_active_program` | Det program, der kører |
| `binary_sensor.…_door` | on, når lågen er åben |
| `sensor.…_energy_forecast` | Forventet strøm i % |
| `switch.…_extra_dry` | Ekstra tør |
| `switch.…_hygiene_plus` | Hygiejne+ |
| `switch.…_intensiv_zone` | Intensiv zone |
| `sensor.…_operation_state` | Tilstand: inactive, ready, run, pause, finished m.fl. |
| `select.…_power_state` | Tænd og sluk |
| `binary_sensor.…_program_finished` | on, når programmet er færdigt |
| `sensor.…_program_phase` | Hvor i programmet den er |
| `sensor.…_program_progress` | Hvor langt programmet er, i % |
| `sensor.…_remaining_program_time` | Tid tilbage |
| `sensor.…_rinse_aid` | Afspænding |
| `sensor.…_salt` | Salt |
| `select.…_selected_program` | Valg af program |
| `button.…_start` | Start |
| `sensor.…_start_in` | Udskudt: tid til start |
| `switch.…_variospeedplus` | VarioSpeed+ |
| `sensor.…_water_forecast` | Forventet vand i % |

### Ovn og dampovn

| Enhed | Hvad den viser eller gør |
| --- | --- |
| `button.…_abort` | Stop |
| `sensor.…_active_program` | Det program, der kører |
| `number.…_alarm_clock` | Æggeur i sekunder |
| `binary_sensor.…_alarm_clock_elapsed` | on, når æggeuret ringer |
| `switch.…_child_lock` | Børnesikring |
| `sensor.…_current_meatprobe_temperature` | Stegetermometer |
| `sensor.…_current_temperature` | Temperatur i ovnen nu |
| `binary_sensor.…_door` | on, når lågen er åben |
| `number.…_duration` | Varighed i sekunder |
| `sensor.…_elapsed_program_time` | Tid siden start |
| `switch.…_fast_preheat` | Hurtig varme |
| `sensor.…_finish_in` | Udskudt: tid til færdig |
| `sensor.…_operation_state` | Tilstand: inactive, ready, run, pause, finished m.fl. |
| `switch.…_oven_light_during_operation` | Ovnlys |
| `button.…_pause` | Pause |
| `select.…_power_state` | Tænd og sluk |
| `sensor.…_process_phase` | Hvor i programmet den er |
| `binary_sensor.…_program_finished` | on, når programmet er færdigt |
| `sensor.…_program_progress` | Hvor langt programmet er, i % |
| `sensor.…_remaining_program_time` | Tid tilbage |
| `button.…_resume` | Fortsæt |
| `select.…_selected_program` | Valg af program |
| `number.…_setpoint_temperature` | Temperatur |
| `button.…_start` | Start |
| `sensor.…_start_in` | Udskudt: tid til start |
| `sensor.…_water_tank` | Vandtank |

## Airfryer (VeSync, model med to kurve)

| Enhed | Hvad den viser eller gør |
| --- | --- |
| `sensor.…_basket_1_cooking_end` | Tidspunkt, hvor maden er færdig (og det samme for `basket_2`) |
| `sensor.…_basket_1_cooking_set_temperature` | Indstillet temperatur (og det samme for `basket_2`) |
| `sensor.…_basket_1_cooking_set_time` | Indstillet tid i sekunder (og det samme for `basket_2`) |
| `sensor.…_basket_1_cooking_status` | Tilstand: standby, cooking, pull_out, cooking_end m.fl. (og det samme for `basket_2`) |
| `sensor.…_basket_1_current_temperature` | Temperatur i ovnen nu (og det samme for `basket_2`) |
| `button.…_basket_1_stop_cooking` | Stop kurven (og det samme for `basket_2`) |
| `binary_sensor.…_sync_baskets` | on, når kurvene følges ad |

## Ventilation

Lavet til et Nilan-anlæg, men kan bruges til andre anlæg, der har de samme oplysninger.

| Felt | Slags enhed |
| --- | --- |
| `klima` | `climate`, ønsket temperatur |
| `trin` | `number`, 1 til 4 |
| `trin_navne` | Fire navne, fx `[Hverdag, Mere luft, Frisk luft, Bad]` |
| `program` | `select` |
| `fugt` | `sensor`, luftfugtighed i % |
| `ude`, `ind`, `fra`, `ud` | `sensor`, temperatur på frisk luft, luft ind i huset, luft fra huset og luft ud af huset |
| `varmegenbrug` | `sensor`, % |
| `blaeser_ind`, `blaeser_ud` | `sensor`, % |
| `bypass`, `aarsag` | `sensor` med tekst |
| `spjaeld` | `binary_sensor` |
| `alarmer` | `sensor`, antal |
| `filter` | `binary_sensor`, `on`, når filtret skal skiftes |
| `filter_dage`, `filter_interval` | `sensor`, dage til skift og dage mellem skift |
