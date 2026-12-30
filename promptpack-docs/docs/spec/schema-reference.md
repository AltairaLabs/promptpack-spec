---
title: "PromptPack Specification"
---

# PromptPack Specification

- [1. Property `PromptPack Specification > $schema`](#schema)
- [2. Property `PromptPack Specification > id`](#id)
- [3. Property `PromptPack Specification > name`](#name)
- [4. Property `PromptPack Specification > version`](#version)
- [5. Property `PromptPack Specification > description`](#description)
- [6. Property `PromptPack Specification > template_engine`](#template_engine)
  - [6.1. Property `PromptPack Specification > template_engine > version`](#template_engine_version)
  - [6.2. Property `PromptPack Specification > template_engine > syntax`](#template_engine_syntax)
  - [6.3. Property `PromptPack Specification > template_engine > features`](#template_engine_features)
    - [6.3.1. PromptPack Specification > template_engine > features > features items](#template_engine_features_items)
- [7. Property `PromptPack Specification > prompts`](#prompts)
  - [7.1. Property `PromptPack Specification > prompts > Prompt`](#prompts_additionalProperties)
    - [7.1.1. Property `PromptPack Specification > prompts > additionalProperties > id`](#prompts_additionalProperties_id)
    - [7.1.2. Property `PromptPack Specification > prompts > additionalProperties > name`](#prompts_additionalProperties_name)
    - [7.1.3. Property `PromptPack Specification > prompts > additionalProperties > description`](#prompts_additionalProperties_description)
    - [7.1.4. Property `PromptPack Specification > prompts > additionalProperties > version`](#prompts_additionalProperties_version)
    - [7.1.5. Property `PromptPack Specification > prompts > additionalProperties > system_template`](#prompts_additionalProperties_system_template)
    - [7.1.6. Property `PromptPack Specification > prompts > additionalProperties > variables`](#prompts_additionalProperties_variables)
      - [7.1.6.1. PromptPack Specification > prompts > additionalProperties > variables > Variable](#prompts_additionalProperties_variables_items)
        - [7.1.6.1.1. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > name`](#prompts_additionalProperties_variables_items_name)
        - [7.1.6.1.2. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > type`](#prompts_additionalProperties_variables_items_type)
        - [7.1.6.1.3. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > required`](#prompts_additionalProperties_variables_items_required)
        - [7.1.6.1.4. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > default`](#prompts_additionalProperties_variables_items_default)
        - [7.1.6.1.5. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > description`](#prompts_additionalProperties_variables_items_description)
        - [7.1.6.1.6. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > example`](#prompts_additionalProperties_variables_items_example)
        - [7.1.6.1.7. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation`](#prompts_additionalProperties_variables_items_validation)
          - [7.1.6.1.7.1. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > pattern`](#prompts_additionalProperties_variables_items_validation_pattern)
          - [7.1.6.1.7.2. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > min_length`](#prompts_additionalProperties_variables_items_validation_min_length)
          - [7.1.6.1.7.3. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > max_length`](#prompts_additionalProperties_variables_items_validation_max_length)
          - [7.1.6.1.7.4. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > minimum`](#prompts_additionalProperties_variables_items_validation_minimum)
          - [7.1.6.1.7.5. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > maximum`](#prompts_additionalProperties_variables_items_validation_maximum)
          - [7.1.6.1.7.6. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > enum`](#prompts_additionalProperties_variables_items_validation_enum)
            - [7.1.6.1.7.6.1. PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > enum > enum items](#prompts_additionalProperties_variables_items_validation_enum_items)
        - [7.1.6.1.8. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding`](#prompts_additionalProperties_variables_items_binding)
          - [7.1.6.1.8.1. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding > kind`](#prompts_additionalProperties_variables_items_binding_kind)
          - [7.1.6.1.8.2. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding > field`](#prompts_additionalProperties_variables_items_binding_field)
          - [7.1.6.1.8.3. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding > auto_populate`](#prompts_additionalProperties_variables_items_binding_auto_populate)
          - [7.1.6.1.8.4. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding > filter`](#prompts_additionalProperties_variables_items_binding_filter)
    - [7.1.7. Property `PromptPack Specification > prompts > additionalProperties > tools`](#prompts_additionalProperties_tools)
      - [7.1.7.1. PromptPack Specification > prompts > additionalProperties > tools > tools items](#prompts_additionalProperties_tools_items)
    - [7.1.8. Property `PromptPack Specification > prompts > additionalProperties > tool_policy`](#prompts_additionalProperties_tool_policy)
      - [7.1.8.1. Property `PromptPack Specification > prompts > additionalProperties > tool_policy > tool_choice`](#prompts_additionalProperties_tool_policy_tool_choice)
      - [7.1.8.2. Property `PromptPack Specification > prompts > additionalProperties > tool_policy > max_rounds`](#prompts_additionalProperties_tool_policy_max_rounds)
      - [7.1.8.3. Property `PromptPack Specification > prompts > additionalProperties > tool_policy > max_tool_calls_per_turn`](#prompts_additionalProperties_tool_policy_max_tool_calls_per_turn)
      - [7.1.8.4. Property `PromptPack Specification > prompts > additionalProperties > tool_policy > blocklist`](#prompts_additionalProperties_tool_policy_blocklist)
        - [7.1.8.4.1. PromptPack Specification > prompts > additionalProperties > tool_policy > blocklist > blocklist items](#prompts_additionalProperties_tool_policy_blocklist_items)
    - [7.1.9. Property `PromptPack Specification > prompts > additionalProperties > pipeline`](#prompts_additionalProperties_pipeline)
      - [7.1.9.1. Property `PromptPack Specification > prompts > additionalProperties > pipeline > stages`](#prompts_additionalProperties_pipeline_stages)
        - [7.1.9.1.1. PromptPack Specification > prompts > additionalProperties > pipeline > stages > stages items](#prompts_additionalProperties_pipeline_stages_items)
      - [7.1.9.2. Property `PromptPack Specification > prompts > additionalProperties > pipeline > middleware`](#prompts_additionalProperties_pipeline_middleware)
        - [7.1.9.2.1. PromptPack Specification > prompts > additionalProperties > pipeline > middleware > MiddlewareConfig](#prompts_additionalProperties_pipeline_middleware_items)
          - [7.1.9.2.1.1. Property `PromptPack Specification > prompts > additionalProperties > pipeline > middleware > middleware items > type`](#prompts_additionalProperties_pipeline_middleware_items_type)
          - [7.1.9.2.1.2. Property `PromptPack Specification > prompts > additionalProperties > pipeline > middleware > middleware items > config`](#prompts_additionalProperties_pipeline_middleware_items_config)
    - [7.1.10. Property `PromptPack Specification > prompts > additionalProperties > parameters`](#prompts_additionalProperties_parameters)
      - [7.1.10.1. Property `PromptPack Specification > prompts > additionalProperties > parameters > temperature`](#prompts_additionalProperties_parameters_temperature)
      - [7.1.10.2. Property `PromptPack Specification > prompts > additionalProperties > parameters > max_tokens`](#prompts_additionalProperties_parameters_max_tokens)
      - [7.1.10.3. Property `PromptPack Specification > prompts > additionalProperties > parameters > top_p`](#prompts_additionalProperties_parameters_top_p)
      - [7.1.10.4. Property `PromptPack Specification > prompts > additionalProperties > parameters > top_k`](#prompts_additionalProperties_parameters_top_k)
      - [7.1.10.5. Property `PromptPack Specification > prompts > additionalProperties > parameters > frequency_penalty`](#prompts_additionalProperties_parameters_frequency_penalty)
      - [7.1.10.6. Property `PromptPack Specification > prompts > additionalProperties > parameters > presence_penalty`](#prompts_additionalProperties_parameters_presence_penalty)
    - [7.1.11. Property `PromptPack Specification > prompts > additionalProperties > validators`](#prompts_additionalProperties_validators)
      - [7.1.11.1. PromptPack Specification > prompts > additionalProperties > validators > Validator](#prompts_additionalProperties_validators_items)
        - [7.1.11.1.1. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > id`](#prompts_additionalProperties_validators_items_id)
        - [7.1.11.1.2. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > type`](#prompts_additionalProperties_validators_items_type)
        - [7.1.11.1.3. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > enabled`](#prompts_additionalProperties_validators_items_enabled)
        - [7.1.11.1.4. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > message`](#prompts_additionalProperties_validators_items_message)
        - [7.1.11.1.5. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > fail_on_violation`](#prompts_additionalProperties_validators_items_fail_on_violation)
        - [7.1.11.1.6. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > params`](#prompts_additionalProperties_validators_items_params)
        - [7.1.11.1.7. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > extensions`](#prompts_additionalProperties_validators_items_extensions)
    - [7.1.12. Property `PromptPack Specification > prompts > additionalProperties > evals`](#prompts_additionalProperties_evals)
      - [7.1.12.1. PromptPack Specification > prompts > additionalProperties > evals > Eval](#prompts_additionalProperties_evals_items)
        - [7.1.12.1.1. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > id`](#prompts_additionalProperties_evals_items_id)
        - [7.1.12.1.2. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > description`](#prompts_additionalProperties_evals_items_description)
        - [7.1.12.1.3. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > type`](#prompts_additionalProperties_evals_items_type)
        - [7.1.12.1.4. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > trigger`](#prompts_additionalProperties_evals_items_trigger)
        - [7.1.12.1.5. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > sample_percentage`](#prompts_additionalProperties_evals_items_sample_percentage)
        - [7.1.12.1.6. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > enabled`](#prompts_additionalProperties_evals_items_enabled)
        - [7.1.12.1.7. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > params`](#prompts_additionalProperties_evals_items_params)
        - [7.1.12.1.8. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric`](#prompts_additionalProperties_evals_items_metric)
          - [7.1.12.1.8.1. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > name`](#prompts_additionalProperties_evals_items_metric_name)
          - [7.1.12.1.8.2. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > type`](#prompts_additionalProperties_evals_items_metric_type)
          - [7.1.12.1.8.3. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > range`](#prompts_additionalProperties_evals_items_metric_range)
            - [7.1.12.1.8.3.1. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > range > min`](#prompts_additionalProperties_evals_items_metric_range_min)
            - [7.1.12.1.8.3.2. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > range > max`](#prompts_additionalProperties_evals_items_metric_range_max)
        - [7.1.12.1.9. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > threshold`](#prompts_additionalProperties_evals_items_threshold)
          - [7.1.12.1.9.1. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > threshold > operator`](#prompts_additionalProperties_evals_items_threshold_operator)
          - [7.1.12.1.9.2. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > threshold > value`](#prompts_additionalProperties_evals_items_threshold_value)
        - [7.1.12.1.10. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > message`](#prompts_additionalProperties_evals_items_message)
        - [7.1.12.1.11. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > when`](#prompts_additionalProperties_evals_items_when)
        - [7.1.12.1.12. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > groups`](#prompts_additionalProperties_evals_items_groups)
          - [7.1.12.1.12.1. PromptPack Specification > prompts > additionalProperties > evals > evals items > groups > groups items](#prompts_additionalProperties_evals_items_groups_items)
        - [7.1.12.1.13. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > extensions`](#prompts_additionalProperties_evals_items_extensions)
    - [7.1.13. Property `PromptPack Specification > prompts > additionalProperties > provider`](#prompts_additionalProperties_provider)
    - [7.1.14. Property `PromptPack Specification > prompts > additionalProperties > tested_models`](#prompts_additionalProperties_tested_models)
      - [7.1.14.1. PromptPack Specification > prompts > additionalProperties > tested_models > TestedModel](#prompts_additionalProperties_tested_models_items)
        - [7.1.14.1.1. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > provider`](#prompts_additionalProperties_tested_models_items_provider)
        - [7.1.14.1.2. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > model`](#prompts_additionalProperties_tested_models_items_model)
        - [7.1.14.1.3. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > date`](#prompts_additionalProperties_tested_models_items_date)
        - [7.1.14.1.4. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > success_rate`](#prompts_additionalProperties_tested_models_items_success_rate)
        - [7.1.14.1.5. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > avg_tokens`](#prompts_additionalProperties_tested_models_items_avg_tokens)
        - [7.1.14.1.6. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > avg_cost`](#prompts_additionalProperties_tested_models_items_avg_cost)
        - [7.1.14.1.7. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > avg_latency_ms`](#prompts_additionalProperties_tested_models_items_avg_latency_ms)
        - [7.1.14.1.8. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > notes`](#prompts_additionalProperties_tested_models_items_notes)
    - [7.1.15. Property `PromptPack Specification > prompts > additionalProperties > model_overrides`](#prompts_additionalProperties_model_overrides)
      - [7.1.15.1. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > ModelOverride`](#prompts_additionalProperties_model_overrides_additionalProperties)
        - [7.1.15.1.1. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > additionalProperties > system_template_prefix`](#prompts_additionalProperties_model_overrides_additionalProperties_system_template_prefix)
        - [7.1.15.1.2. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > additionalProperties > system_template_suffix`](#prompts_additionalProperties_model_overrides_additionalProperties_system_template_suffix)
        - [7.1.15.1.3. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > additionalProperties > system_template`](#prompts_additionalProperties_model_overrides_additionalProperties_system_template)
        - [7.1.15.1.4. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > additionalProperties > parameters`](#prompts_additionalProperties_model_overrides_additionalProperties_parameters)
    - [7.1.16. Property `PromptPack Specification > prompts > additionalProperties > media`](#prompts_additionalProperties_media)
      - [7.1.16.1. Property `PromptPack Specification > prompts > additionalProperties > media > enabled`](#prompts_additionalProperties_media_enabled)
      - [7.1.16.2. Property `PromptPack Specification > prompts > additionalProperties > media > supported_types`](#prompts_additionalProperties_media_supported_types)
        - [7.1.16.2.1. PromptPack Specification > prompts > additionalProperties > media > supported_types > supported_types items](#prompts_additionalProperties_media_supported_types_items)
      - [7.1.16.3. Property `PromptPack Specification > prompts > additionalProperties > media > image`](#prompts_additionalProperties_media_image)
        - [7.1.16.3.1. Property `PromptPack Specification > prompts > additionalProperties > media > image > max_size_mb`](#prompts_additionalProperties_media_image_max_size_mb)
        - [7.1.16.3.2. Property `PromptPack Specification > prompts > additionalProperties > media > image > allowed_formats`](#prompts_additionalProperties_media_image_allowed_formats)
          - [7.1.16.3.2.1. PromptPack Specification > prompts > additionalProperties > media > image > allowed_formats > allowed_formats items](#prompts_additionalProperties_media_image_allowed_formats_items)
        - [7.1.16.3.3. Property `PromptPack Specification > prompts > additionalProperties > media > image > default_detail`](#prompts_additionalProperties_media_image_default_detail)
        - [7.1.16.3.4. Property `PromptPack Specification > prompts > additionalProperties > media > image > require_caption`](#prompts_additionalProperties_media_image_require_caption)
        - [7.1.16.3.5. Property `PromptPack Specification > prompts > additionalProperties > media > image > max_images_per_msg`](#prompts_additionalProperties_media_image_max_images_per_msg)
      - [7.1.16.4. Property `PromptPack Specification > prompts > additionalProperties > media > audio`](#prompts_additionalProperties_media_audio)
        - [7.1.16.4.1. Property `PromptPack Specification > prompts > additionalProperties > media > audio > max_size_mb`](#prompts_additionalProperties_media_audio_max_size_mb)
        - [7.1.16.4.2. Property `PromptPack Specification > prompts > additionalProperties > media > audio > allowed_formats`](#prompts_additionalProperties_media_audio_allowed_formats)
          - [7.1.16.4.2.1. PromptPack Specification > prompts > additionalProperties > media > audio > allowed_formats > allowed_formats items](#prompts_additionalProperties_media_audio_allowed_formats_items)
        - [7.1.16.4.3. Property `PromptPack Specification > prompts > additionalProperties > media > audio > max_duration_sec`](#prompts_additionalProperties_media_audio_max_duration_sec)
        - [7.1.16.4.4. Property `PromptPack Specification > prompts > additionalProperties > media > audio > require_metadata`](#prompts_additionalProperties_media_audio_require_metadata)
      - [7.1.16.5. Property `PromptPack Specification > prompts > additionalProperties > media > video`](#prompts_additionalProperties_media_video)
        - [7.1.16.5.1. Property `PromptPack Specification > prompts > additionalProperties > media > video > max_size_mb`](#prompts_additionalProperties_media_video_max_size_mb)
        - [7.1.16.5.2. Property `PromptPack Specification > prompts > additionalProperties > media > video > allowed_formats`](#prompts_additionalProperties_media_video_allowed_formats)
          - [7.1.16.5.2.1. PromptPack Specification > prompts > additionalProperties > media > video > allowed_formats > allowed_formats items](#prompts_additionalProperties_media_video_allowed_formats_items)
        - [7.1.16.5.3. Property `PromptPack Specification > prompts > additionalProperties > media > video > max_duration_sec`](#prompts_additionalProperties_media_video_max_duration_sec)
        - [7.1.16.5.4. Property `PromptPack Specification > prompts > additionalProperties > media > video > require_metadata`](#prompts_additionalProperties_media_video_require_metadata)
      - [7.1.16.6. Property `PromptPack Specification > prompts > additionalProperties > media > document`](#prompts_additionalProperties_media_document)
        - [7.1.16.6.1. Property `PromptPack Specification > prompts > additionalProperties > media > document > max_size_mb`](#prompts_additionalProperties_media_document_max_size_mb)
        - [7.1.16.6.2. Property `PromptPack Specification > prompts > additionalProperties > media > document > allowed_formats`](#prompts_additionalProperties_media_document_allowed_formats)
          - [7.1.16.6.2.1. PromptPack Specification > prompts > additionalProperties > media > document > allowed_formats > allowed_formats items](#prompts_additionalProperties_media_document_allowed_formats_items)
        - [7.1.16.6.3. Property `PromptPack Specification > prompts > additionalProperties > media > document > max_pages`](#prompts_additionalProperties_media_document_max_pages)
        - [7.1.16.6.4. Property `PromptPack Specification > prompts > additionalProperties > media > document > require_metadata`](#prompts_additionalProperties_media_document_require_metadata)
        - [7.1.16.6.5. Property `PromptPack Specification > prompts > additionalProperties > media > document > extraction_mode`](#prompts_additionalProperties_media_document_extraction_mode)
      - [7.1.16.7. Property `PromptPack Specification > prompts > additionalProperties > media > examples`](#prompts_additionalProperties_media_examples)
        - [7.1.16.7.1. PromptPack Specification > prompts > additionalProperties > media > examples > MultimodalExample](#prompts_additionalProperties_media_examples_items)
          - [7.1.16.7.1.1. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > name`](#prompts_additionalProperties_media_examples_items_name)
          - [7.1.16.7.1.2. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > description`](#prompts_additionalProperties_media_examples_items_description)
          - [7.1.16.7.1.3. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > role`](#prompts_additionalProperties_media_examples_items_role)
          - [7.1.16.7.1.4. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts`](#prompts_additionalProperties_media_examples_items_parts)
            - [7.1.16.7.1.4.1. PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > ContentPart](#prompts_additionalProperties_media_examples_items_parts_items)
              - [7.1.16.7.1.4.1.1. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > type`](#prompts_additionalProperties_media_examples_items_parts_items_type)
              - [7.1.16.7.1.4.1.2. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > text`](#prompts_additionalProperties_media_examples_items_parts_items_text)
              - [7.1.16.7.1.4.1.3. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media`](#prompts_additionalProperties_media_examples_items_parts_items_media)
                - [7.1.16.7.1.4.1.3.1. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > file_path`](#prompts_additionalProperties_media_examples_items_parts_items_media_file_path)
                - [7.1.16.7.1.4.1.3.2. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > url`](#prompts_additionalProperties_media_examples_items_parts_items_media_url)
                - [7.1.16.7.1.4.1.3.3. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > base64`](#prompts_additionalProperties_media_examples_items_parts_items_media_base64)
                - [7.1.16.7.1.4.1.3.4. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > mime_type`](#prompts_additionalProperties_media_examples_items_parts_items_media_mime_type)
                - [7.1.16.7.1.4.1.3.5. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > detail`](#prompts_additionalProperties_media_examples_items_parts_items_media_detail)
                - [7.1.16.7.1.4.1.3.6. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > caption`](#prompts_additionalProperties_media_examples_items_parts_items_media_caption)
      - [7.1.16.8. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties`](#prompts_additionalProperties_media_additionalProperties)
        - [7.1.16.8.1. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > ImageConfig`](#prompts_additionalProperties_media_additionalProperties_oneOf_i0)
        - [7.1.16.8.2. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > AudioConfig`](#prompts_additionalProperties_media_additionalProperties_oneOf_i1)
        - [7.1.16.8.3. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > VideoConfig`](#prompts_additionalProperties_media_additionalProperties_oneOf_i2)
        - [7.1.16.8.4. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > DocumentConfig`](#prompts_additionalProperties_media_additionalProperties_oneOf_i3)
        - [7.1.16.8.5. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > GenericMediaTypeConfig`](#prompts_additionalProperties_media_additionalProperties_oneOf_i4)
          - [7.1.16.8.5.1. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > max_size_mb`](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_max_size_mb)
          - [7.1.16.8.5.2. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > allowed_formats`](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_allowed_formats)
            - [7.1.16.8.5.2.1. PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > allowed_formats > allowed_formats items](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_allowed_formats_items)
          - [7.1.16.8.5.3. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > require_metadata`](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_require_metadata)
          - [7.1.16.8.5.4. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > validation_params`](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_validation_params)
    - [7.1.17. Property `PromptPack Specification > prompts > additionalProperties > extensions`](#prompts_additionalProperties_extensions)
- [8. Property `PromptPack Specification > fragments`](#fragments)
  - [8.1. Property `PromptPack Specification > fragments > additionalProperties`](#fragments_additionalProperties)
- [9. Property `PromptPack Specification > tools`](#tools)
  - [9.1. Property `PromptPack Specification > tools > Tool`](#tools_additionalProperties)
    - [9.1.1. Property `PromptPack Specification > tools > additionalProperties > name`](#tools_additionalProperties_name)
    - [9.1.2. Property `PromptPack Specification > tools > additionalProperties > description`](#tools_additionalProperties_description)
    - [9.1.3. Property `PromptPack Specification > tools > additionalProperties > parameters`](#tools_additionalProperties_parameters)
      - [9.1.3.1. Property `PromptPack Specification > tools > additionalProperties > parameters > type`](#tools_additionalProperties_parameters_type)
      - [9.1.3.2. Property `PromptPack Specification > tools > additionalProperties > parameters > properties`](#tools_additionalProperties_parameters_properties)
        - [9.1.3.2.1. Property `PromptPack Specification > tools > additionalProperties > parameters > properties > additionalProperties`](#tools_additionalProperties_parameters_properties_additionalProperties)
      - [9.1.3.3. Property `PromptPack Specification > tools > additionalProperties > parameters > required`](#tools_additionalProperties_parameters_required)
        - [9.1.3.3.1. PromptPack Specification > tools > additionalProperties > parameters > required > required items](#tools_additionalProperties_parameters_required_items)
    - [9.1.4. Property `PromptPack Specification > tools > additionalProperties > action_scope`](#tools_additionalProperties_action_scope)
      - [9.1.4.1. Property `PromptPack Specification > tools > additionalProperties > action_scope > effect`](#tools_additionalProperties_action_scope_effect)
      - [9.1.4.2. Property `PromptPack Specification > tools > additionalProperties > action_scope > reversibility`](#tools_additionalProperties_action_scope_reversibility)
      - [9.1.4.3. Property `PromptPack Specification > tools > additionalProperties > action_scope > data_classes`](#tools_additionalProperties_action_scope_data_classes)
        - [9.1.4.3.1. PromptPack Specification > tools > additionalProperties > action_scope > data_classes > data_classes items](#tools_additionalProperties_action_scope_data_classes_items)
      - [9.1.4.4. Property `PromptPack Specification > tools > additionalProperties > action_scope > extensions`](#tools_additionalProperties_action_scope_extensions)
    - [9.1.5. Property `PromptPack Specification > tools > additionalProperties > extensions`](#tools_additionalProperties_extensions)
- [10. Property `PromptPack Specification > metadata`](#metadata)
  - [10.1. Property `PromptPack Specification > metadata > domain`](#metadata_domain)
  - [10.2. Property `PromptPack Specification > metadata > language`](#metadata_language)
  - [10.3. Property `PromptPack Specification > metadata > tags`](#metadata_tags)
    - [10.3.1. PromptPack Specification > metadata > tags > tags items](#metadata_tags_items)
  - [10.4. Property `PromptPack Specification > metadata > cost_estimate`](#metadata_cost_estimate)
    - [10.4.1. Property `PromptPack Specification > metadata > cost_estimate > min_cost_usd`](#metadata_cost_estimate_min_cost_usd)
    - [10.4.2. Property `PromptPack Specification > metadata > cost_estimate > max_cost_usd`](#metadata_cost_estimate_max_cost_usd)
    - [10.4.3. Property `PromptPack Specification > metadata > cost_estimate > avg_cost_usd`](#metadata_cost_estimate_avg_cost_usd)
  - [10.5. Property `PromptPack Specification > metadata > governance`](#metadata_governance)
    - [10.5.1. Property `PromptPack Specification > metadata > governance > vocabularies`](#metadata_governance_vocabularies)
      - [10.5.1.1. Property `PromptPack Specification > metadata > governance > vocabularies > additionalProperties`](#metadata_governance_vocabularies_additionalProperties)
    - [10.5.2. Property `PromptPack Specification > metadata > governance > intended_purpose`](#metadata_governance_intended_purpose)
    - [10.5.3. Property `PromptPack Specification > metadata > governance > foreseeable_misuse`](#metadata_governance_foreseeable_misuse)
      - [10.5.3.1. PromptPack Specification > metadata > governance > foreseeable_misuse > foreseeable_misuse items](#metadata_governance_foreseeable_misuse_items)
    - [10.5.4. Property `PromptPack Specification > metadata > governance > autonomy_level`](#metadata_governance_autonomy_level)
    - [10.5.5. Property `PromptPack Specification > metadata > governance > accountable_owner`](#metadata_governance_accountable_owner)
    - [10.5.6. Property `PromptPack Specification > metadata > governance > operator_role`](#metadata_governance_operator_role)
    - [10.5.7. Property `PromptPack Specification > metadata > governance > risk_classification`](#metadata_governance_risk_classification)
    - [10.5.8. Property `PromptPack Specification > metadata > governance > intended_deployment_contexts`](#metadata_governance_intended_deployment_contexts)
      - [10.5.8.1. PromptPack Specification > metadata > governance > intended_deployment_contexts > intended_deployment_contexts items](#metadata_governance_intended_deployment_contexts_items)
    - [10.5.9. Property `PromptPack Specification > metadata > governance > capabilities`](#metadata_governance_capabilities)
      - [10.5.9.1. PromptPack Specification > metadata > governance > capabilities > capabilities items](#metadata_governance_capabilities_items)
    - [10.5.10. Property `PromptPack Specification > metadata > governance > approved_environments`](#metadata_governance_approved_environments)
      - [10.5.10.1. PromptPack Specification > metadata > governance > approved_environments > approved_environments items](#metadata_governance_approved_environments_items)
    - [10.5.11. Property `PromptPack Specification > metadata > governance > requires_ai_disclosure`](#metadata_governance_requires_ai_disclosure)
    - [10.5.12. Property `PromptPack Specification > metadata > governance > extensions`](#metadata_governance_extensions)
    - [10.5.13. Property `PromptPack Specification > metadata > governance > independent_of`](#metadata_governance_independent_of)
      - [10.5.13.1. Property `PromptPack Specification > metadata > governance > independent_of > axes`](#metadata_governance_independent_of_axes)
        - [10.5.13.1.1. PromptPack Specification > metadata > governance > independent_of > axes > axes items](#metadata_governance_independent_of_axes_items)
      - [10.5.13.2. Property `PromptPack Specification > metadata > governance > independent_of > enforcement`](#metadata_governance_independent_of_enforcement)
    - [10.5.14. Property `PromptPack Specification > metadata > governance > obligations`](#metadata_governance_obligations)
      - [10.5.14.1. PromptPack Specification > metadata > governance > obligations > Obligation](#metadata_governance_obligations_items)
        - [10.5.14.1.1. Property `PromptPack Specification > metadata > governance > obligations > obligations items > id`](#metadata_governance_obligations_items_id)
        - [10.5.14.1.2. Property `PromptPack Specification > metadata > governance > obligations > obligations items > obligation`](#metadata_governance_obligations_items_obligation)
        - [10.5.14.1.3. Property `PromptPack Specification > metadata > governance > obligations > obligations items > applies_to`](#metadata_governance_obligations_items_applies_to)
          - [10.5.14.1.3.1. Property `PromptPack Specification > metadata > governance > obligations > obligations items > applies_to > capability`](#metadata_governance_obligations_items_applies_to_capability)
          - [10.5.14.1.3.2. Property `PromptPack Specification > metadata > governance > obligations > obligations items > applies_to > data_class`](#metadata_governance_obligations_items_applies_to_data_class)
          - [10.5.14.1.3.3. Property `PromptPack Specification > metadata > governance > obligations > obligations items > applies_to > risk_classification`](#metadata_governance_obligations_items_applies_to_risk_classification)
        - [10.5.14.1.4. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls`](#metadata_governance_obligations_items_controls)
          - [10.5.14.1.4.1. PromptPack Specification > metadata > governance > obligations > obligations items > controls > ObligationControl](#metadata_governance_obligations_items_controls_items)
            - [10.5.14.1.4.1.1. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls > controls items > field`](#metadata_governance_obligations_items_controls_items_field)
            - [10.5.14.1.4.1.2. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls > controls items > validator`](#metadata_governance_obligations_items_controls_items_validator)
            - [10.5.14.1.4.1.3. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls > controls items > eval`](#metadata_governance_obligations_items_controls_items_eval)
            - [10.5.14.1.4.1.4. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls > controls items > external`](#metadata_governance_obligations_items_controls_items_external)
        - [10.5.14.1.5. Property `PromptPack Specification > metadata > governance > obligations > obligations items > note`](#metadata_governance_obligations_items_note)
        - [10.5.14.1.6. Property `PromptPack Specification > metadata > governance > obligations > obligations items > extensions`](#metadata_governance_obligations_items_extensions)
    - [10.5.15. Property `PromptPack Specification > metadata > governance > reviews`](#metadata_governance_reviews)
      - [10.5.15.1. PromptPack Specification > metadata > governance > reviews > Review](#metadata_governance_reviews_items)
        - [10.5.15.1.1. Property `PromptPack Specification > metadata > governance > reviews > reviews items > id`](#metadata_governance_reviews_items_id)
        - [10.5.15.1.2. Property `PromptPack Specification > metadata > governance > reviews > reviews items > type`](#metadata_governance_reviews_items_type)
        - [10.5.15.1.3. Property `PromptPack Specification > metadata > governance > reviews > reviews items > cadence`](#metadata_governance_reviews_items_cadence)
        - [10.5.15.1.4. Property `PromptPack Specification > metadata > governance > reviews > reviews items > owner`](#metadata_governance_reviews_items_owner)
        - [10.5.15.1.5. Property `PromptPack Specification > metadata > governance > reviews > reviews items > satisfies`](#metadata_governance_reviews_items_satisfies)
          - [10.5.15.1.5.1. PromptPack Specification > metadata > governance > reviews > reviews items > satisfies > satisfies items](#metadata_governance_reviews_items_satisfies_items)
        - [10.5.15.1.6. Property `PromptPack Specification > metadata > governance > reviews > reviews items > eval`](#metadata_governance_reviews_items_eval)
        - [10.5.15.1.7. Property `PromptPack Specification > metadata > governance > reviews > reviews items > extensions`](#metadata_governance_reviews_items_extensions)
- [11. Property `PromptPack Specification > compilation`](#compilation)
  - [11.1. Property `PromptPack Specification > compilation > compiled_with`](#compilation_compiled_with)
  - [11.2. Property `PromptPack Specification > compilation > created_at`](#compilation_created_at)
  - [11.3. Property `PromptPack Specification > compilation > schema`](#compilation_schema)
  - [11.4. Property `PromptPack Specification > compilation > source`](#compilation_source)
- [12. Property `PromptPack Specification > evals`](#evals)
  - [12.1. PromptPack Specification > evals > Eval](#evals_items)
- [13. Property `PromptPack Specification > workflow`](#workflow)
  - [13.1. Property `PromptPack Specification > workflow > version`](#workflow_version)
  - [13.2. Property `PromptPack Specification > workflow > entry`](#workflow_entry)
  - [13.3. Property `PromptPack Specification > workflow > states`](#workflow_states)
    - [13.3.1. Property `PromptPack Specification > workflow > states > WorkflowState`](#workflow_states_additionalProperties)
      - [13.3.1.1. If (orchestration = "composition")](#autogenerated_heading_2)
        - [13.3.1.1.1. The following properties are required](#autogenerated_heading_3)
      - [13.3.1.2. Else (i.e.  orchestration != "composition")](#autogenerated_heading_4)
        - [13.3.1.2.1. The following properties are required](#autogenerated_heading_5)
      - [13.3.1.3. Property `PromptPack Specification > workflow > states > additionalProperties > prompt_task`](#workflow_states_additionalProperties_prompt_task)
      - [13.3.1.4. Property `PromptPack Specification > workflow > states > additionalProperties > description`](#workflow_states_additionalProperties_description)
      - [13.3.1.5. Property `PromptPack Specification > workflow > states > additionalProperties > on_event`](#workflow_states_additionalProperties_on_event)
        - [13.3.1.5.1. Property `PromptPack Specification > workflow > states > additionalProperties > on_event > additionalProperties`](#workflow_states_additionalProperties_on_event_additionalProperties)
      - [13.3.1.6. Property `PromptPack Specification > workflow > states > additionalProperties > persistence`](#workflow_states_additionalProperties_persistence)
      - [13.3.1.7. Property `PromptPack Specification > workflow > states > additionalProperties > orchestration`](#workflow_states_additionalProperties_orchestration)
      - [13.3.1.8. Property `PromptPack Specification > workflow > states > additionalProperties > control`](#workflow_states_additionalProperties_control)
      - [13.3.1.9. Property `PromptPack Specification > workflow > states > additionalProperties > composition`](#workflow_states_additionalProperties_composition)
      - [13.3.1.10. Property `PromptPack Specification > workflow > states > additionalProperties > skills`](#workflow_states_additionalProperties_skills)
      - [13.3.1.11. Property `PromptPack Specification > workflow > states > additionalProperties > terminal`](#workflow_states_additionalProperties_terminal)
      - [13.3.1.12. Property `PromptPack Specification > workflow > states > additionalProperties > max_visits`](#workflow_states_additionalProperties_max_visits)
      - [13.3.1.13. Property `PromptPack Specification > workflow > states > additionalProperties > on_max_visits`](#workflow_states_additionalProperties_on_max_visits)
      - [13.3.1.14. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts`](#workflow_states_additionalProperties_artifacts)
        - [13.3.1.14.1. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts > ArtifactDef`](#workflow_states_additionalProperties_artifacts_additionalProperties)
          - [13.3.1.14.1.1. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts > additionalProperties > type`](#workflow_states_additionalProperties_artifacts_additionalProperties_type)
          - [13.3.1.14.1.2. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts > additionalProperties > description`](#workflow_states_additionalProperties_artifacts_additionalProperties_description)
          - [13.3.1.14.1.3. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts > additionalProperties > mode`](#workflow_states_additionalProperties_artifacts_additionalProperties_mode)
      - [13.3.1.15. Property `PromptPack Specification > workflow > states > additionalProperties > extensions`](#workflow_states_additionalProperties_extensions)
  - [13.4. Property `PromptPack Specification > workflow > engine`](#workflow_engine)
    - [13.4.1. Property `PromptPack Specification > workflow > engine > budget`](#workflow_engine_budget)
      - [13.4.1.1. Property `PromptPack Specification > workflow > engine > budget > max_total_visits`](#workflow_engine_budget_max_total_visits)
      - [13.4.1.2. Property `PromptPack Specification > workflow > engine > budget > max_tool_calls`](#workflow_engine_budget_max_tool_calls)
      - [13.4.1.3. Property `PromptPack Specification > workflow > engine > budget > max_wall_time_sec`](#workflow_engine_budget_max_wall_time_sec)
- [14. Property `PromptPack Specification > agents`](#agents)
  - [14.1. Property `PromptPack Specification > agents > entry`](#agents_entry)
  - [14.2. Property `PromptPack Specification > agents > members`](#agents_members)
    - [14.2.1. Property `PromptPack Specification > agents > members > AgentDef`](#agents_members_additionalProperties)
      - [14.2.1.1. Property `PromptPack Specification > agents > members > additionalProperties > description`](#agents_members_additionalProperties_description)
      - [14.2.1.2. Property `PromptPack Specification > agents > members > additionalProperties > tags`](#agents_members_additionalProperties_tags)
        - [14.2.1.2.1. PromptPack Specification > agents > members > additionalProperties > tags > tags items](#agents_members_additionalProperties_tags_items)
      - [14.2.1.3. Property `PromptPack Specification > agents > members > additionalProperties > input_modes`](#agents_members_additionalProperties_input_modes)
        - [14.2.1.3.1. PromptPack Specification > agents > members > additionalProperties > input_modes > input_modes items](#agents_members_additionalProperties_input_modes_items)
      - [14.2.1.4. Property `PromptPack Specification > agents > members > additionalProperties > output_modes`](#agents_members_additionalProperties_output_modes)
        - [14.2.1.4.1. PromptPack Specification > agents > members > additionalProperties > output_modes > output_modes items](#agents_members_additionalProperties_output_modes_items)
      - [14.2.1.5. Property `PromptPack Specification > agents > members > additionalProperties > state`](#agents_members_additionalProperties_state)
      - [14.2.1.6. Property `PromptPack Specification > agents > members > additionalProperties > governance`](#agents_members_additionalProperties_governance)
      - [14.2.1.7. Property `PromptPack Specification > agents > members > additionalProperties > extensions`](#agents_members_additionalProperties_extensions)
- [15. Property `PromptPack Specification > skills`](#skills)
  - [15.1. PromptPack Specification > skills > SkillSource](#skills_items)
    - [15.1.1. Property `PromptPack Specification > skills > skills items > oneOf > item 0`](#skills_items_oneOf_i0)
    - [15.1.2. Property `PromptPack Specification > skills > skills items > oneOf > SkillPathSource`](#skills_items_oneOf_i1)
      - [15.1.2.1. Property `PromptPack Specification > skills > skills items > oneOf > item 1 > path`](#skills_items_oneOf_i1_path)
      - [15.1.2.2. Property `PromptPack Specification > skills > skills items > oneOf > item 1 > preload`](#skills_items_oneOf_i1_preload)
    - [15.1.3. Property `PromptPack Specification > skills > skills items > oneOf > InlineSkill`](#skills_items_oneOf_i2)
      - [15.1.3.1. Property `PromptPack Specification > skills > skills items > oneOf > item 2 > name`](#skills_items_oneOf_i2_name)
      - [15.1.3.2. Property `PromptPack Specification > skills > skills items > oneOf > item 2 > description`](#skills_items_oneOf_i2_description)
      - [15.1.3.3. Property `PromptPack Specification > skills > skills items > oneOf > item 2 > instructions`](#skills_items_oneOf_i2_instructions)
- [16. Property `PromptPack Specification > compositions`](#compositions)
  - [16.1. Property `PromptPack Specification > compositions > Composition`](#compositions_additionalProperties)
    - [16.1.1. Property `PromptPack Specification > compositions > additionalProperties > version`](#compositions_additionalProperties_version)
    - [16.1.2. Property `PromptPack Specification > compositions > additionalProperties > description`](#compositions_additionalProperties_description)
    - [16.1.3. Property `PromptPack Specification > compositions > additionalProperties > durable`](#compositions_additionalProperties_durable)
    - [16.1.4. Property `PromptPack Specification > compositions > additionalProperties > input_schema`](#compositions_additionalProperties_input_schema)
    - [16.1.5. Property `PromptPack Specification > compositions > additionalProperties > output_schema`](#compositions_additionalProperties_output_schema)
    - [16.1.6. Property `PromptPack Specification > compositions > additionalProperties > output`](#compositions_additionalProperties_output)
    - [16.1.7. Property `PromptPack Specification > compositions > additionalProperties > steps`](#compositions_additionalProperties_steps)
      - [16.1.7.1. PromptPack Specification > compositions > additionalProperties > steps > Step](#compositions_additionalProperties_steps_items)
        - [16.1.7.1.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > PromptStep`](#compositions_additionalProperties_steps_items_oneOf_i0)
          - [16.1.7.1.1.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > kind`](#compositions_additionalProperties_steps_items_oneOf_i0_kind)
          - [16.1.7.1.1.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > prompt_task`](#compositions_additionalProperties_steps_items_oneOf_i0_prompt_task)
          - [16.1.7.1.1.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > provider`](#compositions_additionalProperties_steps_items_oneOf_i0_provider)
          - [16.1.7.1.1.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > input`](#compositions_additionalProperties_steps_items_oneOf_i0_input)
            - [16.1.7.1.1.4.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > input > oneOf > item 0`](#compositions_additionalProperties_steps_items_oneOf_i0_input_oneOf_i0)
            - [16.1.7.1.1.4.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > input > oneOf > item 1`](#compositions_additionalProperties_steps_items_oneOf_i0_input_oneOf_i1)
          - [16.1.7.1.1.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > output_schema`](#compositions_additionalProperties_steps_items_oneOf_i0_output_schema)
        - [16.1.7.1.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > AgentStep`](#compositions_additionalProperties_steps_items_oneOf_i1)
          - [16.1.7.1.2.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > kind`](#compositions_additionalProperties_steps_items_oneOf_i1_kind)
          - [16.1.7.1.2.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > prompt_task`](#compositions_additionalProperties_steps_items_oneOf_i1_prompt_task)
          - [16.1.7.1.2.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > provider`](#compositions_additionalProperties_steps_items_oneOf_i1_provider)
          - [16.1.7.1.2.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > input`](#compositions_additionalProperties_steps_items_oneOf_i1_input)
          - [16.1.7.1.2.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > tools`](#compositions_additionalProperties_steps_items_oneOf_i1_tools)
            - [16.1.7.1.2.5.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > tools > tools items](#compositions_additionalProperties_steps_items_oneOf_i1_tools_items)
          - [16.1.7.1.2.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination`](#compositions_additionalProperties_steps_items_oneOf_i1_termination)
            - [16.1.7.1.2.6.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > max_steps`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_max_steps)
            - [16.1.7.1.2.6.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > tool_called`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_tool_called)
            - [16.1.7.1.2.6.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate)
              - [16.1.7.1.2.6.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > tool`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_tool)
              - [16.1.7.1.2.6.3.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > args`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_args)
              - [16.1.7.1.2.6.3.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass)
                - [16.1.7.1.2.6.3.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > ComparePredicate`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0)
                  - [16.1.7.1.2.6.3.3.1.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 0 > path`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0_path)
                  - [16.1.7.1.2.6.3.3.1.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 0 > op`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0_op)
                  - [16.1.7.1.2.6.3.3.1.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 0 > value`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0_value)
                - [16.1.7.1.2.6.3.3.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > ExistsPredicate`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i1)
                  - [16.1.7.1.2.6.3.3.2.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 1 > path`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i1_path)
                  - [16.1.7.1.2.6.3.3.2.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 1 > exists`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i1_exists)
                - [16.1.7.1.2.6.3.3.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > AllOfPredicate`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i2)
                  - [16.1.7.1.2.6.3.3.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 2 > all_of`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i2_all_of)
                    - [16.1.7.1.2.6.3.3.3.1.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 2 > all_of > Predicate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i2_all_of_items)
                - [16.1.7.1.2.6.3.3.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > AnyOfPredicate`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i3)
                  - [16.1.7.1.2.6.3.3.4.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 3 > any_of`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i3_any_of)
                    - [16.1.7.1.2.6.3.3.4.1.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 3 > any_of > Predicate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i3_any_of_items)
                - [16.1.7.1.2.6.3.3.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > NotPredicate`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i4)
                  - [16.1.7.1.2.6.3.3.5.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 4 > not`](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i4_not)
          - [16.1.7.1.2.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > output_schema`](#compositions_additionalProperties_steps_items_oneOf_i1_output_schema)
        - [16.1.7.1.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > ToolStep`](#compositions_additionalProperties_steps_items_oneOf_i2)
          - [16.1.7.1.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 2 > kind`](#compositions_additionalProperties_steps_items_oneOf_i2_kind)
          - [16.1.7.1.3.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 2 > tool`](#compositions_additionalProperties_steps_items_oneOf_i2_tool)
          - [16.1.7.1.3.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 2 > args`](#compositions_additionalProperties_steps_items_oneOf_i2_args)
        - [16.1.7.1.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > BranchStep`](#compositions_additionalProperties_steps_items_oneOf_i3)
          - [16.1.7.1.4.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 3 > kind`](#compositions_additionalProperties_steps_items_oneOf_i3_kind)
          - [16.1.7.1.4.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 3 > predicate`](#compositions_additionalProperties_steps_items_oneOf_i3_predicate)
          - [16.1.7.1.4.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 3 > then`](#compositions_additionalProperties_steps_items_oneOf_i3_then)
          - [16.1.7.1.4.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 3 > else`](#compositions_additionalProperties_steps_items_oneOf_i3_else)
        - [16.1.7.1.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > ParallelStep`](#compositions_additionalProperties_steps_items_oneOf_i4)
          - [16.1.7.1.5.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > kind`](#compositions_additionalProperties_steps_items_oneOf_i4_kind)
          - [16.1.7.1.5.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > branches`](#compositions_additionalProperties_steps_items_oneOf_i4_branches)
            - [16.1.7.1.5.2.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > branches > Step](#compositions_additionalProperties_steps_items_oneOf_i4_branches_items)
          - [16.1.7.1.5.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > reduce`](#compositions_additionalProperties_steps_items_oneOf_i4_reduce)
            - [16.1.7.1.5.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > reduce > strategy`](#compositions_additionalProperties_steps_items_oneOf_i4_reduce_strategy)
            - [16.1.7.1.5.3.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > reduce > into`](#compositions_additionalProperties_steps_items_oneOf_i4_reduce_into)
        - [16.1.7.1.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > ForeachStep`](#compositions_additionalProperties_steps_items_oneOf_i5)
          - [16.1.7.1.6.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > kind`](#compositions_additionalProperties_steps_items_oneOf_i5_kind)
          - [16.1.7.1.6.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > items`](#compositions_additionalProperties_steps_items_oneOf_i5_items)
          - [16.1.7.1.6.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > as`](#compositions_additionalProperties_steps_items_oneOf_i5_as)
          - [16.1.7.1.6.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > key`](#compositions_additionalProperties_steps_items_oneOf_i5_key)
          - [16.1.7.1.6.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > max_items`](#compositions_additionalProperties_steps_items_oneOf_i5_max_items)
          - [16.1.7.1.6.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step`](#compositions_additionalProperties_steps_items_oneOf_i5_step)
            - [16.1.7.1.6.6.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > PromptStep`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i0)
            - [16.1.7.1.6.6.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > AgentStep`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i1)
            - [16.1.7.1.6.6.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > ToolStep`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i2)
            - [16.1.7.1.6.6.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > ParallelStep`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i3)
            - [16.1.7.1.6.6.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > AwaitEventStep`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4)
              - [16.1.7.1.6.6.5.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 4 > kind`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4_kind)
              - [16.1.7.1.6.6.5.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 4 > event`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4_event)
              - [16.1.7.1.6.6.5.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 4 > payload_schema`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4_payload_schema)
            - [16.1.7.1.6.6.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > TeamStep`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5)
              - [16.1.7.1.6.6.6.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > kind`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_kind)
              - [16.1.7.1.6.6.6.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > goal`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_goal)
              - [16.1.7.1.6.6.6.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > roles`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_roles)
                - [16.1.7.1.6.6.6.3.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > roles > roles items](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_roles_items)
              - [16.1.7.1.6.6.6.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > start`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_start)
                - [16.1.7.1.6.6.6.4.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > start > start items](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_start_items)
              - [16.1.7.1.6.6.6.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > organize`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_organize)
              - [16.1.7.1.6.6.6.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > output_schema`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_output_schema)
              - [16.1.7.1.6.6.6.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > gate`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_gate)
            - [16.1.7.1.6.6.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > ExtensionStep`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i6)
              - [16.1.7.1.6.6.7.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 6 > kind`](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i6_kind)
            - [16.1.7.1.6.6.8. Must **not** be](#autogenerated_heading_6)
              - [16.1.7.1.6.6.8.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > not > anyOf > item 0`](#compositions_additionalProperties_steps_items_oneOf_i5_step_not_anyOf_i0)
                - [16.1.7.1.6.6.8.1.1. The following properties are required](#autogenerated_heading_7)
              - [16.1.7.1.6.6.8.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > not > anyOf > item 1`](#compositions_additionalProperties_steps_items_oneOf_i5_step_not_anyOf_i1)
                - [16.1.7.1.6.6.8.2.1. The following properties are required](#autogenerated_heading_8)
            - [16.1.7.1.6.6.9. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > kind`](#compositions_additionalProperties_steps_items_oneOf_i5_step_kind)
            - [16.1.7.1.6.6.10. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > description`](#compositions_additionalProperties_steps_items_oneOf_i5_step_description)
            - [16.1.7.1.6.6.11. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > modifiers`](#compositions_additionalProperties_steps_items_oneOf_i5_step_modifiers)
          - [16.1.7.1.6.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > reduce`](#compositions_additionalProperties_steps_items_oneOf_i5_reduce)
        - [16.1.7.1.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > AwaitEventStep`](#compositions_additionalProperties_steps_items_oneOf_i6)
        - [16.1.7.1.8. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > TeamStep`](#compositions_additionalProperties_steps_items_oneOf_i7)
        - [16.1.7.1.9. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > ExtensionStep`](#compositions_additionalProperties_steps_items_oneOf_i8)
        - [16.1.7.1.10. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > id`](#compositions_additionalProperties_steps_items_id)
        - [16.1.7.1.11. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > kind`](#compositions_additionalProperties_steps_items_kind)
        - [16.1.7.1.12. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > description`](#compositions_additionalProperties_steps_items_description)
        - [16.1.7.1.13. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > depends_on`](#compositions_additionalProperties_steps_items_depends_on)
          - [16.1.7.1.13.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > depends_on > depends_on items](#compositions_additionalProperties_steps_items_depends_on_items)
        - [16.1.7.1.14. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers`](#compositions_additionalProperties_steps_items_modifiers)
          - [16.1.7.1.14.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > retry`](#compositions_additionalProperties_steps_items_modifiers_retry)
            - [16.1.7.1.14.1.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > retry > max_attempts`](#compositions_additionalProperties_steps_items_modifiers_retry_max_attempts)
          - [16.1.7.1.14.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > timeout`](#compositions_additionalProperties_steps_items_modifiers_timeout)
            - [16.1.7.1.14.2.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > timeout > seconds`](#compositions_additionalProperties_steps_items_modifiers_timeout_seconds)
            - [16.1.7.1.14.2.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > timeout > on_timeout`](#compositions_additionalProperties_steps_items_modifiers_timeout_on_timeout)
          - [16.1.7.1.14.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > eval`](#compositions_additionalProperties_steps_items_modifiers_eval)
            - [16.1.7.1.14.3.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > eval > eval items](#compositions_additionalProperties_steps_items_modifiers_eval_items)
    - [16.1.8. Property `PromptPack Specification > compositions > additionalProperties > engine`](#compositions_additionalProperties_engine)
    - [16.1.9. Property `PromptPack Specification > compositions > additionalProperties > extensions`](#compositions_additionalProperties_extensions)
- [17. Property `PromptPack Specification > requires`](#requires)
  - [17.1. Property `PromptPack Specification > requires > providers`](#requires_providers)
    - [17.1.1. PromptPack Specification > requires > providers > ProviderRequirement](#requires_providers_items)
      - [17.1.1.1. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 0`](#requires_providers_items_oneOf_i0)
      - [17.1.1.2. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1`](#requires_providers_items_oneOf_i1)
        - [17.1.1.2.1. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > key`](#requires_providers_items_oneOf_i1_key)
        - [17.1.1.2.2. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > role`](#requires_providers_items_oneOf_i1_role)
        - [17.1.1.2.3. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > required`](#requires_providers_items_oneOf_i1_required)
        - [17.1.1.2.4. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > description`](#requires_providers_items_oneOf_i1_description)
        - [17.1.1.2.5. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities`](#requires_providers_items_oneOf_i1_capabilities)
          - [17.1.1.2.5.1. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > modalities`](#requires_providers_items_oneOf_i1_capabilities_modalities)
            - [17.1.1.2.5.1.1. PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > modalities > modalities items](#requires_providers_items_oneOf_i1_capabilities_modalities_items)
          - [17.1.1.2.5.2. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > min_context_tokens`](#requires_providers_items_oneOf_i1_capabilities_min_context_tokens)
          - [17.1.1.2.5.3. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > tool_use`](#requires_providers_items_oneOf_i1_capabilities_tool_use)
          - [17.1.1.2.5.4. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > structured_output`](#requires_providers_items_oneOf_i1_capabilities_structured_output)
          - [17.1.1.2.5.5. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > embedding_dimensions`](#requires_providers_items_oneOf_i1_capabilities_embedding_dimensions)

**Title:** PromptPack Specification

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | No          |
| **Additional properties** | Not allowed |

**Description:** Schema for packaging, testing, and running multi-prompt conversational systems with multimodal, workflow, agent, agent-loop, skills, and composition support. Agents may be backed by a workflow state (AgentDef.state) to expose stateful, looping behavior. Workflow states may use 'composition' orchestration to run a declarative step graph (RFC 0010), which may fan out over a list with 'foreach' (RFC 0018), wait for external events, limit step time and require runs to survive restarts (RFC 0019). A pack may declare the model providers it needs to run via the optional 'requires.providers' block (RFC 0012). Packs may declare governance facts (metadata.governance) and per-tool action scope (Tool.action_scope) so consequence is recorded alongside capability. Workflow states may declare who holds the next turn via 'control' (RFC 0014). Validator.fail_on_violation is deprecated — validators always enforce (RFC 0015). Governance may record the obligations a declaration triggers and the controls that discharge them, recurring reviews, and independence requirements; policy decision points carry an opaque 'extensions' slot (RFC 0016). Prompts and composition prompt/agent steps may name the provider requirement that runs them via 'provider' (RFC 0017). Resource limits are runtime policy: WorkflowBudget, tool_policy.max_rounds, tool_policy.max_tool_calls_per_turn, TerminationPredicate.max_steps and retry.max_attempts are deprecated, and agent-step 'termination' is optional (RFC 0020). A composition step's object input fills its prompt's declared variables, and an agent step's own tools list replaces its prompt's (RFC 0023). An agent step's termination may carry a 'gate', a tool check that must pass before the step ends (RFC 0021). A 'team' step gives a goal to several agents that share a board (RFC 0022).

**Examples:**

```json
{
    "$schema": "https://promptpack.org/schema/v1/promptpack.schema.json",
    "id": "customer-support",
    "name": "Customer Support Pack",
    "version": "1.0.0",
    "description": "Complete customer support prompt pack with multiple task types",
    "template_engine": {
        "version": "v1",
        "syntax": "{{variable}}",
        "features": [
            "basic_substitution",
            "fragments"
        ]
    },
    "prompts": {
        "support": {
            "id": "support",
            "name": "Support Bot",
            "description": "General customer support assistant",
            "version": "1.0.0",
            "system_template": "You are a {{role}} assistant for {{company}}.",
            "variables": [
                {
                    "name": "role",
                    "type": "string",
                    "required": true,
                    "description": "The role of the assistant",
                    "example": "support agent"
                }
            ],
            "tools": [
                "lookup_order"
            ],
            "parameters": {
                "temperature": 0.7,
                "max_tokens": 1500
            }
        }
    },
    "tools": {
        "lookup_order": {
            "name": "lookup_order",
            "description": "Look up order details by order ID",
            "parameters": {
                "type": "object",
                "properties": {
                    "order_id": {
                        "type": "string",
                        "description": "The order ID to look up"
                    }
                },
                "required": [
                    "order_id"
                ]
            }
        }
    }
}
```

```json
{
    "$schema": "https://promptpack.org/schema/v1/promptpack.schema.json",
    "id": "image-analyzer",
    "name": "Image Analysis Pack",
    "version": "1.0.0",
    "description": "Multimodal pack for analyzing images with vision models",
    "template_engine": {
        "version": "v1",
        "syntax": "{{variable}}",
        "features": [
            "basic_substitution"
        ]
    },
    "prompts": {
        "analyze": {
            "id": "analyze",
            "name": "Image Analyzer",
            "description": "Analyzes images and provides detailed descriptions",
            "version": "1.0.0",
            "system_template": "You are an expert image analyst. Provide detailed, accurate descriptions of images.",
            "parameters": {
                "temperature": 0.7,
                "max_tokens": 1000
            },
            "media": {
                "enabled": true,
                "supported_types": [
                    "image"
                ],
                "image": {
                    "max_size_mb": 20,
                    "allowed_formats": [
                        "jpeg",
                        "png",
                        "webp"
                    ],
                    "default_detail": "high",
                    "max_images_per_msg": 5
                },
                "examples": [
                    {
                        "name": "simple-image-analysis",
                        "description": "Basic image analysis with a single photo",
                        "role": "user",
                        "parts": [
                            {
                                "type": "text",
                                "text": "What's in this image?"
                            },
                            {
                                "type": "image",
                                "media": {
                                    "file_path": "examples/photo.jpg",
                                    "mime_type": "image/jpeg",
                                    "detail": "high",
                                    "caption": "Sample photo for analysis"
                                }
                            }
                        ]
                    }
                ]
            }
        }
    }
}
```

| Property                               | Pattern | Type   | Deprecated | Definition                | Title/Description                                                                                                                                                                                                                                                                                                         |
| -------------------------------------- | ------- | ------ | ---------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [$schema](#schema )                  | No      | string | No         | -                         | JSON Schema reference for validation and IDE support                                                                                                                                                                                                                                                                      |
| + [id](#id )                           | No      | string | No         | -                         | Unique identifier for the pack. Used for referencing and caching. Should be lowercase with hyphens.                                                                                                                                                                                                                       |
| + [name](#name )                       | No      | string | No         | -                         | Human-readable name for the pack. Displayed in UIs and documentation.                                                                                                                                                                                                                                                     |
| + [version](#version )                 | No      | string | No         | -                         | Pack version following Semantic Versioning 2.0.0 (MAJOR.MINOR.PATCH). Can optionally include 'v' prefix. Use MAJOR for breaking changes, MINOR for new features, PATCH for bug fixes. This version tracks the pack as a whole, while individual prompts can have independent versions.                                    |
| - [description](#description )         | No      | string | No         | -                         | Detailed description of the pack's purpose, use cases, and contents. Supports markdown formatting.                                                                                                                                                                                                                        |
| + [template_engine](#template_engine ) | No      | object | No         | -                         | Template engine configuration shared across all prompts in the pack. Defines how variables are substituted and fragments are resolved.                                                                                                                                                                                    |
| + [prompts](#prompts )                 | No      | object | No         | -                         | Map of task_type to prompt configuration. Each key is a task type (e.g., 'support', 'sales') and each value is a complete prompt definition. A pack must contain at least one prompt.                                                                                                                                     |
| - [fragments](#fragments )             | No      | object | No         | -                         | Shared template fragments that can be referenced by any prompt in the pack. Fragments are reusable text blocks resolved at compile time. Keys are fragment names, values are fragment content.                                                                                                                            |
| - [tools](#tools )                     | No      | object | No         | -                         | Tool definitions that can be referenced by prompts. Tools enable the LLM to call external functions. Keys are tool names, values are tool specifications following the JSON Schema for function calling.                                                                                                                  |
| - [metadata](#metadata )               | No      | object | No         | -                         | Optional pack-level metadata for categorization, discovery, and operational planning.                                                                                                                                                                                                                                     |
| - [compilation](#compilation )         | No      | object | No         | -                         | Information about when and how this pack was compiled. Generated automatically by the packc compiler.                                                                                                                                                                                                                     |
| - [evals](#evals )                     | No      | array  | No         | -                         | Pack-level eval definitions that apply across all prompts. Useful for cross-cutting quality concerns like brand consistency or safety checks. Prompt-level evals with the same id override pack-level evals.                                                                                                              |
| - [workflow](#workflow )               | No      | object | No         | In #/$defs/WorkflowConfig | Workflow configuration defining a state machine over the pack's prompts. Each state references a prompt key and declares event-driven transitions.                                                                                                                                                                        |
| - [agents](#agents )                   | No      | object | No         | In #/$defs/AgentsConfig   | Agent configuration mapping prompts to A2A-compatible agent definitions. Enables multi-agent orchestration via the Agent-to-Agent protocol.                                                                                                                                                                               |
| - [skills](#skills )                   | No      | array  | No         | -                         | Skill sources for progressive-disclosure knowledge loading. Each entry is either a string (path or package reference), a SkillPathSource object, or an InlineSkill object.                                                                                                                                                |
| - [compositions](#compositions )       | No      | object | No         | -                         | Map of composition name to composition definition (RFC 0010). Each composition declares a named step graph that a runtime may invoke as a structured-input/structured-output unit. Compositions are reached only through workflow states whose orchestration is 'composition'. Optional; packs without it are unaffected. |
| - [requires](#requires )               | No      | object | No         | -                         | External resources the pack needs to run (RFC 0012). Optional; when present, validated strictly. Reserved for future requirement categories (e.g. tools, skills).                                                                                                                                                         |

## <a name="schema"></a>1. Property `PromptPack Specification > $schema`

|              |                                                             |
| ------------ | ----------------------------------------------------------- |
| **Type**     | `string`                                                    |
| **Required** | No                                                          |
| **Default**  | `"https://promptpack.org/schema/v1/promptpack.schema.json"` |

**Description:** JSON Schema reference for validation and IDE support

**Example:**

```json
"https://promptpack.org/schema/v1/promptpack.schema.json"
```

## <a name="id"></a>2. Property `PromptPack Specification > id`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Unique identifier for the pack. Used for referencing and caching. Should be lowercase with hyphens.

**Examples:**

```json
"customer-support"
```

```json
"sales-assistant"
```

```json
"technical-help"
```

| Restrictions                      |                                                                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Min length**                    | 1                                                                                                                             |
| **Max length**                    | 100                                                                                                                           |
| **Must match regular expression** | ```^[a-z][a-z0-9-]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-z%5D%5Ba-z0-9-%5D%2A%24&testString=%22customer-support%22) |

## <a name="name"></a>3. Property `PromptPack Specification > name`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Human-readable name for the pack. Displayed in UIs and documentation.

**Examples:**

```json
"Customer Support Pack"
```

```json
"Sales Assistant"
```

```json
"Technical Support"
```

| Restrictions   |     |
| -------------- | --- |
| **Min length** | 1   |
| **Max length** | 200 |

## <a name="version"></a>4. Property `PromptPack Specification > version`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Pack version following Semantic Versioning 2.0.0 (MAJOR.MINOR.PATCH). Can optionally include 'v' prefix. Use MAJOR for breaking changes, MINOR for new features, PATCH for bug fixes. This version tracks the pack as a whole, while individual prompts can have independent versions.

**Examples:**

```json
"1.0.0"
```

```json
"v2.1.3"
```

```json
"1.0.0-alpha"
```

```json
"2.0.0-beta.1+build.123"
```

| Restrictions                      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^v?(0\|[1-9]\d*)\.(0\|[1-9]\d*)\.(0\|[1-9]\d*)(?:-((?:0\|[1-9]\d*\|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0\|[1-9]\d*\|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$``` [Test](https://regex101.com/?regex=%5Ev%3F%280%7C%5B1-9%5D%5Cd%2A%29%5C.%280%7C%5B1-9%5D%5Cd%2A%29%5C.%280%7C%5B1-9%5D%5Cd%2A%29%28%3F%3A-%28%28%3F%3A0%7C%5B1-9%5D%5Cd%2A%7C%5Cd%2A%5Ba-zA-Z-%5D%5B0-9a-zA-Z-%5D%2A%29%28%3F%3A%5C.%28%3F%3A0%7C%5B1-9%5D%5Cd%2A%7C%5Cd%2A%5Ba-zA-Z-%5D%5B0-9a-zA-Z-%5D%2A%29%29%2A%29%29%3F%28%3F%3A%5C%2B%28%5B0-9a-zA-Z-%5D%2B%28%3F%3A%5C.%5B0-9a-zA-Z-%5D%2B%29%2A%29%29%3F%24&testString=%221.0.0%22) |

## <a name="description"></a>5. Property `PromptPack Specification > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Detailed description of the pack's purpose, use cases, and contents. Supports markdown formatting.

**Example:**

```json
"Complete customer support prompt pack with multiple task types for handling support, sales, and technical inquiries"
```

| Restrictions   |      |
| -------------- | ---- |
| **Max length** | 5000 |

## <a name="template_engine"></a>6. Property `PromptPack Specification > template_engine`

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | Yes         |
| **Additional properties** | Not allowed |

**Description:** Template engine configuration shared across all prompts in the pack. Defines how variables are substituted and fragments are resolved.

| Property                                 | Pattern | Type                      | Deprecated | Definition | Title/Description                                                                |
| ---------------------------------------- | ------- | ------------------------- | ---------- | ---------- | -------------------------------------------------------------------------------- |
| + [version](#template_engine_version )   | No      | string                    | No         | -          | Template engine version. Use 'v1' for the current stable version.                |
| + [syntax](#template_engine_syntax )     | No      | string                    | No         | -          | Variable substitution syntax pattern. Defines how variables appear in templates. |
| - [features](#template_engine_features ) | No      | array of enum (of string) | No         | -          | Optional list of supported template features beyond basic substitution.          |

### <a name="template_engine_version"></a>6.1. Property `PromptPack Specification > template_engine > version`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Template engine version. Use 'v1' for the current stable version.

**Examples:**

```json
"v1"
```

```json
"v2"
```

### <a name="template_engine_syntax"></a>6.2. Property `PromptPack Specification > template_engine > syntax`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Variable substitution syntax pattern. Defines how variables appear in templates.

**Examples:**

```json
"{{variable}}"
```

```json
"${variable}"
```

```json
"{variable}"
```

### <a name="template_engine_features"></a>6.3. Property `PromptPack Specification > template_engine > features`

|              |                             |
| ------------ | --------------------------- |
| **Type**     | `array of enum (of string)` |
| **Required** | No                          |

**Description:** Optional list of supported template features beyond basic substitution.

**Example:**

```json
[
    "basic_substitution",
    "fragments"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                   | Description |
| ------------------------------------------------- | ----------- |
| [features items](#template_engine_features_items) | -           |

#### <a name="template_engine_features_items"></a>6.3.1. PromptPack Specification > template_engine > features > features items

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |

Must be one of:
* "basic_substitution"
* "fragments"
* "conditionals"
* "loops"
* "filters"

## <a name="prompts"></a>7. Property `PromptPack Specification > prompts`

|                           |                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------ |
| **Type**                  | `object`                                                                             |
| **Required**              | Yes                                                                                  |
| **Additional properties** | [Each additional property must conform to the schema](#prompts_additionalProperties) |

**Description:** Map of task_type to prompt configuration. Each key is a task type (e.g., 'support', 'sales') and each value is a complete prompt definition. A pack must contain at least one prompt.

**Example:**

```json
{
    "support": {
        "id": "support",
        "name": "Support Bot",
        "version": "1.0.0",
        "system_template": "You are a helpful assistant."
    }
}
```

| Property                             | Pattern | Type   | Deprecated | Definition        | Title/Description                                                                                                                                                                                                                                                 |
| ------------------------------------ | ------- | ------ | ---------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - - additionalProperties | No      | object | No         | In #/$defs/Prompt | A single prompt configuration within a pack. Each prompt represents a specific task type (e.g., 'support', 'sales') with its own template, variables, tools, and validation rules. Prompts within a pack can evolve independently with their own version numbers. |

### <a name="prompts_additionalProperties"></a>7.1. Property `PromptPack Specification > prompts > Prompt`

|                           |                |
| ------------------------- | -------------- |
| **Type**                  | `object`       |
| **Required**              | No             |
| **Additional properties** | Not allowed    |
| **Defined in**            | #/$defs/Prompt |

**Description:** A single prompt configuration within a pack. Each prompt represents a specific task type (e.g., 'support', 'sales') with its own template, variables, tools, and validation rules. Prompts within a pack can evolve independently with their own version numbers.

| Property                                                            | Pattern | Type            | Deprecated | Definition                | Title/Description                                                                                                                                                                             |
| ------------------------------------------------------------------- | ------- | --------------- | ---------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [id](#prompts_additionalProperties_id )                           | No      | string          | No         | -                         | Unique identifier for this prompt, typically matching the task_type key                                                                                                                       |
| + [name](#prompts_additionalProperties_name )                       | No      | string          | No         | -                         | Human-readable name for this prompt                                                                                                                                                           |
| - [description](#prompts_additionalProperties_description )         | No      | string          | No         | -                         | Detailed description of this prompt's purpose and behavior                                                                                                                                    |
| + [version](#prompts_additionalProperties_version )                 | No      | string          | No         | -                         | Prompt version following Semantic Versioning 2.0.0. Independent from pack version, allowing individual prompts to evolve separately.                                                          |
| + [system_template](#prompts_additionalProperties_system_template ) | No      | string          | No         | -                         | The system prompt template. Use template syntax (e.g., `{{variable}}`) for variable substitution. This is the core instruction that guides the LLM's behavior.                                  |
| - [variables](#prompts_additionalProperties_variables )             | No      | array           | No         | -                         | Variable definitions for this prompt. Variables are placeholders in the template that are replaced with actual values at runtime.                                                             |
| - [tools](#prompts_additionalProperties_tools )                     | No      | array of string | No         | -                         | List of tool names that this prompt is allowed to use, unless a composition step gives its own list (RFC 0023). Tools must be defined in the pack-level 'tools' object.                       |
| - [tool_policy](#prompts_additionalProperties_tool_policy )         | No      | object          | No         | In #/$defs/ToolPolicy     | Policy governing how tools can be used by this prompt                                                                                                                                         |
| - [pipeline](#prompts_additionalProperties_pipeline )               | No      | object          | No         | In #/$defs/PipelineConfig | Pipeline configuration defining processing stages and middleware                                                                                                                              |
| - [parameters](#prompts_additionalProperties_parameters )           | No      | object          | No         | In #/$defs/Parameters     | LLM generation parameters like temperature and max_tokens                                                                                                                                     |
| - [validators](#prompts_additionalProperties_validators )           | No      | array           | No         | -                         | Validation rules (guardrails) applied to LLM responses                                                                                                                                        |
| - [evals](#prompts_additionalProperties_evals )                     | No      | array           | No         | -                         | Eval definitions scoped to this prompt. These evals assess the quality of responses generated by this specific prompt. Prompt-level evals with the same id override pack-level evals.         |
| - [provider](#prompts_additionalProperties_provider )               | No      | string          | No         | -                         | Key of the provider requirement (requires.providers[].key, RFC 0012) that runs this prompt. Absent means 'default'. The host binds the key to a concrete provider (RFC 0017).                 |
| - [tested_models](#prompts_additionalProperties_tested_models )     | No      | array           | No         | -                         | Model testing results documenting which models have been tested with this prompt and their performance                                                                                        |
| - [model_overrides](#prompts_additionalProperties_model_overrides ) | No      | object          | No         | -                         | Model-specific template modifications. Keys are model names (e.g., 'claude-3-opus', 'gpt-4'), values are override configurations.                                                             |
| - [media](#prompts_additionalProperties_media )                     | No      | object          | No         | In #/$defs/MediaConfig    | Multimodal content configuration for this prompt. Defines supported media types and validation rules.                                                                                         |
| - [extensions](#prompts_additionalProperties_extensions )           | No      | object          | No         | -                         | Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced. |

#### <a name="prompts_additionalProperties_id"></a>7.1.1. Property `PromptPack Specification > prompts > additionalProperties > id`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Unique identifier for this prompt, typically matching the task_type key

**Examples:**

```json
"support"
```

```json
"sales"
```

```json
"technical_support"
```

| Restrictions                      |                                                                                                                        |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-z][a-z0-9_-]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-z%5D%5Ba-z0-9_-%5D%2A%24&testString=%22support%22) |

#### <a name="prompts_additionalProperties_name"></a>7.1.2. Property `PromptPack Specification > prompts > additionalProperties > name`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Human-readable name for this prompt

**Examples:**

```json
"Support Bot"
```

```json
"Sales Assistant"
```

| Restrictions   |   |
| -------------- | - |
| **Min length** | 1 |

#### <a name="prompts_additionalProperties_description"></a>7.1.3. Property `PromptPack Specification > prompts > additionalProperties > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Detailed description of this prompt's purpose and behavior

**Example:**

```json
"General customer support assistant for handling inquiries"
```

#### <a name="prompts_additionalProperties_version"></a>7.1.4. Property `PromptPack Specification > prompts > additionalProperties > version`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Prompt version following Semantic Versioning 2.0.0. Independent from pack version, allowing individual prompts to evolve separately.

**Examples:**

```json
"1.0.0"
```

```json
"v2.1.0"
```

```json
"1.5.2-beta"
```

| Restrictions                      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^v?(0\|[1-9]\d*)\.(0\|[1-9]\d*)\.(0\|[1-9]\d*)(?:-((?:0\|[1-9]\d*\|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0\|[1-9]\d*\|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$``` [Test](https://regex101.com/?regex=%5Ev%3F%280%7C%5B1-9%5D%5Cd%2A%29%5C.%280%7C%5B1-9%5D%5Cd%2A%29%5C.%280%7C%5B1-9%5D%5Cd%2A%29%28%3F%3A-%28%28%3F%3A0%7C%5B1-9%5D%5Cd%2A%7C%5Cd%2A%5Ba-zA-Z-%5D%5B0-9a-zA-Z-%5D%2A%29%28%3F%3A%5C.%28%3F%3A0%7C%5B1-9%5D%5Cd%2A%7C%5Cd%2A%5Ba-zA-Z-%5D%5B0-9a-zA-Z-%5D%2A%29%29%2A%29%29%3F%28%3F%3A%5C%2B%28%5B0-9a-zA-Z-%5D%2B%28%3F%3A%5C.%5B0-9a-zA-Z-%5D%2B%29%2A%29%29%3F%24&testString=%221.0.0%22) |

#### <a name="prompts_additionalProperties_system_template"></a>7.1.5. Property `PromptPack Specification > prompts > additionalProperties > system_template`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** The system prompt template. Use template syntax (e.g., `{{variable}}`) for variable substitution. This is the core instruction that guides the LLM's behavior.

**Examples:**

```json
"You are a {{role}} assistant for {{company}}.\\n\\nProvide helpful, professional support."
```

```json
"You are an expert in {{domain}}. Help users with {{task_description}}."
```

| Restrictions   |   |
| -------------- | - |
| **Min length** | 1 |

#### <a name="prompts_additionalProperties_variables"></a>7.1.6. Property `PromptPack Specification > prompts > additionalProperties > variables`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Variable definitions for this prompt. Variables are placeholders in the template that are replaced with actual values at runtime.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                           | Description                                                                                                                                       |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Variable](#prompts_additionalProperties_variables_items) | A template variable definition with type information and validation rules. Variables are replaced with actual values when the prompt is rendered. |

##### <a name="prompts_additionalProperties_variables_items"></a>7.1.6.1. PromptPack Specification > prompts > additionalProperties > variables > Variable

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Not allowed      |
| **Defined in**            | #/$defs/Variable |

**Description:** A template variable definition with type information and validation rules. Variables are replaced with actual values when the prompt is rendered.

| Property                                                                    | Pattern | Type    | Deprecated | Definition | Title/Description                                                                              |
| --------------------------------------------------------------------------- | ------- | ------- | ---------- | ---------- | ---------------------------------------------------------------------------------------------- |
| + [name](#prompts_additionalProperties_variables_items_name )               | No      | string  | No         | -          | Variable name used in templates (e.g., `{{name}}`)                                               |
| + [type](#prompts_additionalProperties_variables_items_type )               | No      | string  | No         | -          | Data type of the variable                                                                      |
| + [required](#prompts_additionalProperties_variables_items_required )       | No      | boolean | No         | -          | Whether this variable must be provided. Required variables without values will cause an error. |
| - [default](#prompts_additionalProperties_variables_items_default )         | No      | object  | No         | -          | Default value used when variable is not provided. Cannot be set if required is true.           |
| - [description](#prompts_additionalProperties_variables_items_description ) | No      | string  | No         | -          | Human-readable description of the variable's purpose                                           |
| - [example](#prompts_additionalProperties_variables_items_example )         | No      | object  | No         | -          | Example value showing expected format and content                                              |
| - [validation](#prompts_additionalProperties_variables_items_validation )   | No      | object  | No         | -          | Validation rules applied to the variable value at runtime                                      |
| - [binding](#prompts_additionalProperties_variables_items_binding )         | No      | object  | No         | -          | Declares how this variable is automatically populated from runtime context.                    |

###### <a name="prompts_additionalProperties_variables_items_name"></a>7.1.6.1.1. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > name`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Variable name used in templates (e.g., `{{name}}`)

**Examples:**

```json
"role"
```

```json
"company"
```

```json
"customer_name"
```

| Restrictions                      |                                                                                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-zA-Z_][a-zA-Z0-9_]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-zA-Z_%5D%5Ba-zA-Z0-9_%5D%2A%24&testString=%22role%22) |

###### <a name="prompts_additionalProperties_variables_items_type"></a>7.1.6.1.2. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > type`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Data type of the variable

**Examples:**

```json
"string"
```

```json
"number"
```

```json
"boolean"
```

```json
"object"
```

```json
"array"
```

###### <a name="prompts_additionalProperties_variables_items_required"></a>7.1.6.1.3. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > required`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | Yes       |

**Description:** Whether this variable must be provided. Required variables without values will cause an error.

###### <a name="prompts_additionalProperties_variables_items_default"></a>7.1.6.1.4. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > default`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Default value used when variable is not provided. Cannot be set if required is true.

**Examples:**

```json
"TechCo"
```

```json
42
```

```json
true
```

```json
{
    "key": "value"
}
```

###### <a name="prompts_additionalProperties_variables_items_description"></a>7.1.6.1.5. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Human-readable description of the variable's purpose

**Examples:**

```json
"The role of the assistant"
```

```json
"Customer's account ID"
```

###### <a name="prompts_additionalProperties_variables_items_example"></a>7.1.6.1.6. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > example`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Example value showing expected format and content

**Examples:**

```json
"support agent"
```

```json
"12345"
```

```json
"john@example.com"
```

###### <a name="prompts_additionalProperties_variables_items_validation"></a>7.1.6.1.7. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation`

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | No          |
| **Additional properties** | Not allowed |

**Description:** Validation rules applied to the variable value at runtime

| Property                                                                             | Pattern | Type    | Deprecated | Definition | Title/Description                             |
| ------------------------------------------------------------------------------------ | ------- | ------- | ---------- | ---------- | --------------------------------------------- |
| - [pattern](#prompts_additionalProperties_variables_items_validation_pattern )       | No      | string  | No         | -          | Regular expression pattern (for string types) |
| - [min_length](#prompts_additionalProperties_variables_items_validation_min_length ) | No      | integer | No         | -          | Minimum string length (for string types)      |
| - [max_length](#prompts_additionalProperties_variables_items_validation_max_length ) | No      | integer | No         | -          | Maximum string length (for string types)      |
| - [minimum](#prompts_additionalProperties_variables_items_validation_minimum )       | No      | number  | No         | -          | Minimum numeric value (for number types)      |
| - [maximum](#prompts_additionalProperties_variables_items_validation_maximum )       | No      | number  | No         | -          | Maximum numeric value (for number types)      |
| - [enum](#prompts_additionalProperties_variables_items_validation_enum )             | No      | array   | No         | -          | List of allowed values                        |

###### <a name="prompts_additionalProperties_variables_items_validation_pattern"></a>7.1.6.1.7.1. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > pattern`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Regular expression pattern (for string types)

**Examples:**

```json
"^[a-zA-Z\\\\s]+$"
```

```json
"^\\\\d{5}$"
```

```json
"^[a-z0-9._%+-]+@[a-z0-9.-]+\\\\.[a-z]{2,}$"
```

###### <a name="prompts_additionalProperties_variables_items_validation_min_length"></a>7.1.6.1.7.2. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > min_length`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Minimum string length (for string types)

**Examples:**

```json
3
```

```json
10
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |

###### <a name="prompts_additionalProperties_variables_items_validation_max_length"></a>7.1.6.1.7.3. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > max_length`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum string length (for string types)

**Examples:**

```json
50
```

```json
1000
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="prompts_additionalProperties_variables_items_validation_minimum"></a>7.1.6.1.7.4. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > minimum`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Minimum numeric value (for number types)

**Examples:**

```json
0
```

```json
1
```

```json
100
```

###### <a name="prompts_additionalProperties_variables_items_validation_maximum"></a>7.1.6.1.7.5. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > maximum`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Maximum numeric value (for number types)

**Examples:**

```json
100
```

```json
1000
```

###### <a name="prompts_additionalProperties_variables_items_validation_enum"></a>7.1.6.1.7.6. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > enum`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** List of allowed values

**Examples:**

```json
[
    "low",
    "medium",
    "high"
]
```

```json
[
    1,
    2,
    3
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                   | Description |
| --------------------------------------------------------------------------------- | ----------- |
| [enum items](#prompts_additionalProperties_variables_items_validation_enum_items) | -           |

###### <a name="prompts_additionalProperties_variables_items_validation_enum_items"></a>7.1.6.1.7.6.1. PromptPack Specification > prompts > additionalProperties > variables > variables items > validation > enum > enum items

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

###### <a name="prompts_additionalProperties_variables_items_binding"></a>7.1.6.1.8. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding`

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | No          |
| **Additional properties** | Not allowed |

**Description:** Declares how this variable is automatically populated from runtime context.

| Property                                                                                | Pattern | Type    | Deprecated | Definition | Title/Description                                                                 |
| --------------------------------------------------------------------------------------- | ------- | ------- | ---------- | ---------- | --------------------------------------------------------------------------------- |
| - [kind](#prompts_additionalProperties_variables_items_binding_kind )                   | No      | string  | No         | -          | The binding source kind.                                                          |
| - [field](#prompts_additionalProperties_variables_items_binding_field )                 | No      | string  | No         | -          | The field name within the binding source to extract.                              |
| - [auto_populate](#prompts_additionalProperties_variables_items_binding_auto_populate ) | No      | boolean | No         | -          | Whether this variable is automatically populated at runtime without caller input. |
| - [filter](#prompts_additionalProperties_variables_items_binding_filter )               | No      | string  | No         | -          | Optional filter expression applied to the bound value.                            |

###### <a name="prompts_additionalProperties_variables_items_binding_kind"></a>7.1.6.1.8.1. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding > kind`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** The binding source kind.

**Examples:**

```json
"context"
```

```json
"session"
```

```json
"env"
```

```json
"header"
```

###### <a name="prompts_additionalProperties_variables_items_binding_field"></a>7.1.6.1.8.2. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding > field`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** The field name within the binding source to extract.

**Examples:**

```json
"user_id"
```

```json
"session_id"
```

```json
"locale"
```

###### <a name="prompts_additionalProperties_variables_items_binding_auto_populate"></a>7.1.6.1.8.3. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding > auto_populate`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** Whether this variable is automatically populated at runtime without caller input.

###### <a name="prompts_additionalProperties_variables_items_binding_filter"></a>7.1.6.1.8.4. Property `PromptPack Specification > prompts > additionalProperties > variables > variables items > binding > filter`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Optional filter expression applied to the bound value.

**Examples:**

```json
"lowercase"
```

```json
"trim"
```

#### <a name="prompts_additionalProperties_tools"></a>7.1.7. Property `PromptPack Specification > prompts > additionalProperties > tools`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** List of tool names that this prompt is allowed to use, unless a composition step gives its own list (RFC 0023). Tools must be defined in the pack-level 'tools' object.

**Examples:**

```json
[
    "lookup_order",
    "create_ticket"
]
```

```json
[
    "search_products",
    "get_pricing"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                          | Description |
| -------------------------------------------------------- | ----------- |
| [tools items](#prompts_additionalProperties_tools_items) | -           |

##### <a name="prompts_additionalProperties_tools_items"></a>7.1.7.1. PromptPack Specification > prompts > additionalProperties > tools > tools items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

#### <a name="prompts_additionalProperties_tool_policy"></a>7.1.8. Property `PromptPack Specification > prompts > additionalProperties > tool_policy`

|                           |                    |
| ------------------------- | ------------------ |
| **Type**                  | `object`           |
| **Required**              | No                 |
| **Additional properties** | Not allowed        |
| **Defined in**            | #/$defs/ToolPolicy |

**Description:** Policy governing how tools can be used by this prompt

| Property                                                                                        | Pattern | Type             | Deprecated | Definition | Title/Description                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------- | ------- | ---------------- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [tool_choice](#prompts_additionalProperties_tool_policy_tool_choice )                         | No      | enum (of string) | No         | -          | 'auto' lets the LLM decide when to use tools, 'required' forces tool use, 'none' disables tools                                                                                                                                                                                                                                       |
| - [max_rounds](#prompts_additionalProperties_tool_policy_max_rounds )                           | No      | integer          | No         | -          | DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to. Formerly: maximum number of LLM → tool → LLM cycles allowed per turn. |
| - [max_tool_calls_per_turn](#prompts_additionalProperties_tool_policy_max_tool_calls_per_turn ) | No      | integer          | No         | -          | DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to. Formerly: maximum number of tool calls allowed in a single turn.      |
| - [blocklist](#prompts_additionalProperties_tool_policy_blocklist )                             | No      | array of string  | No         | -          | List of tool names that are not allowed for this prompt (overrides tools list)                                                                                                                                                                                                                                                        |

##### <a name="prompts_additionalProperties_tool_policy_tool_choice"></a>7.1.8.1. Property `PromptPack Specification > prompts > additionalProperties > tool_policy > tool_choice`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |
| **Default**  | `"auto"`           |

**Description:** 'auto' lets the LLM decide when to use tools, 'required' forces tool use, 'none' disables tools

**Examples:**

```json
"auto"
```

```json
"required"
```

Must be one of:
* "auto"
* "required"
* "none"

##### <a name="prompts_additionalProperties_tool_policy_max_rounds"></a>7.1.8.2. Property `PromptPack Specification > prompts > additionalProperties > tool_policy > max_rounds`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to. Formerly: maximum number of LLM → tool → LLM cycles allowed per turn.

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

##### <a name="prompts_additionalProperties_tool_policy_max_tool_calls_per_turn"></a>7.1.8.3. Property `PromptPack Specification > prompts > additionalProperties > tool_policy > max_tool_calls_per_turn`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to. Formerly: maximum number of tool calls allowed in a single turn.

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

##### <a name="prompts_additionalProperties_tool_policy_blocklist"></a>7.1.8.4. Property `PromptPack Specification > prompts > additionalProperties > tool_policy > blocklist`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** List of tool names that are not allowed for this prompt (overrides tools list)

**Example:**

```json
[
    "dangerous_tool",
    "delete_data"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                              | Description |
| ---------------------------------------------------------------------------- | ----------- |
| [blocklist items](#prompts_additionalProperties_tool_policy_blocklist_items) | -           |

###### <a name="prompts_additionalProperties_tool_policy_blocklist_items"></a>7.1.8.4.1. PromptPack Specification > prompts > additionalProperties > tool_policy > blocklist > blocklist items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

#### <a name="prompts_additionalProperties_pipeline"></a>7.1.9. Property `PromptPack Specification > prompts > additionalProperties > pipeline`

|                           |                        |
| ------------------------- | ---------------------- |
| **Type**                  | `object`               |
| **Required**              | No                     |
| **Additional properties** | Not allowed            |
| **Defined in**            | #/$defs/PipelineConfig |

**Description:** Pipeline configuration defining processing stages and middleware

| Property                                                           | Pattern | Type            | Deprecated | Definition | Title/Description                                                                            |
| ------------------------------------------------------------------ | ------- | --------------- | ---------- | ---------- | -------------------------------------------------------------------------------------------- |
| + [stages](#prompts_additionalProperties_pipeline_stages )         | No      | array of string | No         | -          | Ordered list of pipeline stages. Common stages: 'template', 'provider', 'validator'          |
| - [middleware](#prompts_additionalProperties_pipeline_middleware ) | No      | array           | No         | -          | Middleware components with their configurations. Applied in order during pipeline execution. |

##### <a name="prompts_additionalProperties_pipeline_stages"></a>7.1.9.1. Property `PromptPack Specification > prompts > additionalProperties > pipeline > stages`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | Yes               |

**Description:** Ordered list of pipeline stages. Common stages: 'template', 'provider', 'validator'

**Example:**

```json
[
    "template",
    "provider",
    "validator"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                     | Description |
| ------------------------------------------------------------------- | ----------- |
| [stages items](#prompts_additionalProperties_pipeline_stages_items) | -           |

###### <a name="prompts_additionalProperties_pipeline_stages_items"></a>7.1.9.1.1. PromptPack Specification > prompts > additionalProperties > pipeline > stages > stages items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

##### <a name="prompts_additionalProperties_pipeline_middleware"></a>7.1.9.2. Property `PromptPack Specification > prompts > additionalProperties > pipeline > middleware`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Middleware components with their configurations. Applied in order during pipeline execution.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                             | Description                                                     |
| --------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [MiddlewareConfig](#prompts_additionalProperties_pipeline_middleware_items) | Configuration for a single middleware component in the pipeline |

###### <a name="prompts_additionalProperties_pipeline_middleware_items"></a>7.1.9.2.1. PromptPack Specification > prompts > additionalProperties > pipeline > middleware > MiddlewareConfig

|                           |                          |
| ------------------------- | ------------------------ |
| **Type**                  | `object`                 |
| **Required**              | No                       |
| **Additional properties** | Not allowed              |
| **Defined in**            | #/$defs/MiddlewareConfig |

**Description:** Configuration for a single middleware component in the pipeline

| Property                                                                    | Pattern | Type   | Deprecated | Definition | Title/Description                              |
| --------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ---------------------------------------------- |
| + [type](#prompts_additionalProperties_pipeline_middleware_items_type )     | No      | string | No         | -          | Middleware type identifier                     |
| - [config](#prompts_additionalProperties_pipeline_middleware_items_config ) | No      | object | No         | -          | Type-specific configuration for the middleware |

###### <a name="prompts_additionalProperties_pipeline_middleware_items_type"></a>7.1.9.2.1.1. Property `PromptPack Specification > prompts > additionalProperties > pipeline > middleware > middleware items > type`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Middleware type identifier

**Examples:**

```json
"template"
```

```json
"provider"
```

```json
"validator"
```

```json
"custom"
```

###### <a name="prompts_additionalProperties_pipeline_middleware_items_config"></a>7.1.9.2.1.2. Property `PromptPack Specification > prompts > additionalProperties > pipeline > middleware > middleware items > config`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Type-specific configuration for the middleware

| Property                                                                                   | Pattern | Type   | Deprecated | Definition | Title/Description |
| ------------------------------------------------------------------------------------------ | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

#### <a name="prompts_additionalProperties_parameters"></a>7.1.10. Property `PromptPack Specification > prompts > additionalProperties > parameters`

|                           |                    |
| ------------------------- | ------------------ |
| **Type**                  | `object`           |
| **Required**              | No                 |
| **Additional properties** | Not allowed        |
| **Defined in**            | #/$defs/Parameters |

**Description:** LLM generation parameters like temperature and max_tokens

| Property                                                                           | Pattern | Type            | Deprecated | Definition | Title/Description                                                                                   |
| ---------------------------------------------------------------------------------- | ------- | --------------- | ---------- | ---------- | --------------------------------------------------------------------------------------------------- |
| - [temperature](#prompts_additionalProperties_parameters_temperature )             | No      | number          | No         | -          | Sampling temperature (0-2). Higher values make output more random, lower values more deterministic. |
| - [max_tokens](#prompts_additionalProperties_parameters_max_tokens )               | No      | integer         | No         | -          | Maximum number of tokens to generate in the response                                                |
| - [top_p](#prompts_additionalProperties_parameters_top_p )                         | No      | number          | No         | -          | Nucleus sampling parameter (0-1). Alternative to temperature for controlling randomness.            |
| - [top_k](#prompts_additionalProperties_parameters_top_k )                         | No      | integer or null | No         | -          | Top-k sampling parameter. Limits to top K tokens. Null means no limit.                              |
| - [frequency_penalty](#prompts_additionalProperties_parameters_frequency_penalty ) | No      | number          | No         | -          | Penalty for token frequency (-2 to 2). Positive values reduce repetition.                           |
| - [presence_penalty](#prompts_additionalProperties_parameters_presence_penalty )   | No      | number          | No         | -          | Penalty for token presence (-2 to 2). Positive values encourage new topics.                         |

##### <a name="prompts_additionalProperties_parameters_temperature"></a>7.1.10.1. Property `PromptPack Specification > prompts > additionalProperties > parameters > temperature`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Sampling temperature (0-2). Higher values make output more random, lower values more deterministic.

**Examples:**

```json
0.7
```

```json
1.0
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |
| **Maximum**  | &le; 2 |

##### <a name="prompts_additionalProperties_parameters_max_tokens"></a>7.1.10.2. Property `PromptPack Specification > prompts > additionalProperties > parameters > max_tokens`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum number of tokens to generate in the response

**Examples:**

```json
100
```

```json
1000
```

```json
4000
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

##### <a name="prompts_additionalProperties_parameters_top_p"></a>7.1.10.3. Property `PromptPack Specification > prompts > additionalProperties > parameters > top_p`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Nucleus sampling parameter (0-1). Alternative to temperature for controlling randomness.

**Examples:**

```json
0.9
```

```json
1.0
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |
| **Maximum**  | &le; 1 |

##### <a name="prompts_additionalProperties_parameters_top_k"></a>7.1.10.4. Property `PromptPack Specification > prompts > additionalProperties > parameters > top_k`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `integer or null` |
| **Required** | No                |

**Description:** Top-k sampling parameter. Limits to top K tokens. Null means no limit.

**Examples:**

```json
40
```

```json
100
```

```json
null
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

##### <a name="prompts_additionalProperties_parameters_frequency_penalty"></a>7.1.10.5. Property `PromptPack Specification > prompts > additionalProperties > parameters > frequency_penalty`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Penalty for token frequency (-2 to 2). Positive values reduce repetition.

**Examples:**

```json
0
```

```json
0.5
```

| Restrictions |         |
| ------------ | ------- |
| **Minimum**  | &ge; -2 |
| **Maximum**  | &le; 2  |

##### <a name="prompts_additionalProperties_parameters_presence_penalty"></a>7.1.10.6. Property `PromptPack Specification > prompts > additionalProperties > parameters > presence_penalty`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Penalty for token presence (-2 to 2). Positive values encourage new topics.

**Examples:**

```json
0
```

```json
0.5
```

| Restrictions |         |
| ------------ | ------- |
| **Minimum**  | &ge; -2 |
| **Maximum**  | &le; 2  |

#### <a name="prompts_additionalProperties_validators"></a>7.1.11. Property `PromptPack Specification > prompts > additionalProperties > validators`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Validation rules (guardrails) applied to LLM responses

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                             | Description                                                                                                                                                        |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Validator](#prompts_additionalProperties_validators_items) | A validation rule (guardrail) applied to LLM responses. Validators can check content, length, format, and other constraints to ensure response quality and safety. |

##### <a name="prompts_additionalProperties_validators_items"></a>7.1.11.1. PromptPack Specification > prompts > additionalProperties > validators > Validator

|                           |                   |
| ------------------------- | ----------------- |
| **Type**                  | `object`          |
| **Required**              | No                |
| **Additional properties** | Not allowed       |
| **Defined in**            | #/$defs/Validator |

**Description:** A validation rule (guardrail) applied to LLM responses. Validators can check content, length, format, and other constraints to ensure response quality and safety.

| Property                                                                                 | Pattern | Type    | Deprecated | Definition | Title/Description                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------- | ------- | ------- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| - [id](#prompts_additionalProperties_validators_items_id )                               | No      | string  | No         | -          | Optional identifier, so a governance obligation control can name this validator (RFC 0016). Unique across the pack where declared. Does not change how the validator runs.                                                                                                                                               |
| + [type](#prompts_additionalProperties_validators_items_type )                           | No      | string  | No         | -          | The validator type that determines how validation is performed. Not an enum — runtimes define and register their own validator types.                                                                                                                                                                                    |
| - [enabled](#prompts_additionalProperties_validators_items_enabled )                     | No      | boolean | No         | -          | Whether this validator is active. Allows temporarily disabling validators without removing them.                                                                                                                                                                                                                         |
| - [message](#prompts_additionalProperties_validators_items_message )                     | No      | string  | No         | -          | User-facing message returned when the validator blocks content.                                                                                                                                                                                                                                                          |
| - [fail_on_violation](#prompts_additionalProperties_validators_items_fail_on_violation ) | No      | boolean | No         | -          | DEPRECATED as of v1.7.0, removed in v2.0.0 (RFC 0015). Ignored — validators always enforce. A triggered validator rewrites or blocks the assistant message regardless of this value. To disable a validator, use 'enabled: false'. For observation without enforcement, declare an eval and assert on its score instead. |
| - [params](#prompts_additionalProperties_validators_items_params )                       | No      | object  | No         | -          | Validator-specific parameters                                                                                                                                                                                                                                                                                            |
| - [extensions](#prompts_additionalProperties_validators_items_extensions )               | No      | object  | No         | -          | Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced.                                                                                                                            |

###### <a name="prompts_additionalProperties_validators_items_id"></a>7.1.11.1.1. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > id`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Optional identifier, so a governance obligation control can name this validator (RFC 0016). Unique across the pack where declared. Does not change how the validator runs.

| Restrictions                      |                                                                                               |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-z][a-z0-9_-]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-z%5D%5Ba-z0-9_-%5D%2A%24) |

###### <a name="prompts_additionalProperties_validators_items_type"></a>7.1.11.1.2. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > type`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** The validator type that determines how validation is performed. Not an enum — runtimes define and register their own validator types.

**Examples:**

```json
"banned_words"
```

```json
"max_length"
```

```json
"length"
```

```json
"max_sentences"
```

```json
"regex_match"
```

```json
"sentiment"
```

```json
"custom"
```

| Restrictions   |   |
| -------------- | - |
| **Min length** | 1 |

###### <a name="prompts_additionalProperties_validators_items_enabled"></a>7.1.11.1.3. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > enabled`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `true`    |

**Description:** Whether this validator is active. Allows temporarily disabling validators without removing them.

###### <a name="prompts_additionalProperties_validators_items_message"></a>7.1.11.1.4. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > message`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** User-facing message returned when the validator blocks content.

**Examples:**

```json
"Response contains banned words"
```

```json
"Response exceeds maximum length"
```

###### <a name="prompts_additionalProperties_validators_items_fail_on_violation"></a>7.1.11.1.5. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > fail_on_violation`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** DEPRECATED as of v1.7.0, removed in v2.0.0 (RFC 0015). Ignored — validators always enforce. A triggered validator rewrites or blocks the assistant message regardless of this value. To disable a validator, use 'enabled: false'. For observation without enforcement, declare an eval and assert on its score instead.

###### <a name="prompts_additionalProperties_validators_items_params"></a>7.1.11.1.6. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > params`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Validator-specific parameters

**Examples:**

```json
{
    "words": [
        "inappropriate",
        "banned"
    ]
}
```

```json
{
    "max_characters": 1000,
    "max_tokens": 250
}
```

| Property                                                                          | Pattern | Type   | Deprecated | Definition | Title/Description |
| --------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

###### <a name="prompts_additionalProperties_validators_items_extensions"></a>7.1.11.1.7. Property `PromptPack Specification > prompts > additionalProperties > validators > validators items > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced.

| Property                                                                              | Pattern | Type   | Deprecated | Definition | Title/Description |
| ------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

#### <a name="prompts_additionalProperties_evals"></a>7.1.12. Property `PromptPack Specification > prompts > additionalProperties > evals`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Eval definitions scoped to this prompt. These evals assess the quality of responses generated by this specific prompt. Prompt-level evals with the same id override pack-level evals.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                   | Description                                                                                                                                                              |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Eval](#prompts_additionalProperties_evals_items) | An eval definition that declares how to assess LLM output quality. Evals run asynchronously and produce scores or metrics, unlike validators which run inline and block. |

##### <a name="prompts_additionalProperties_evals_items"></a>7.1.12.1. PromptPack Specification > prompts > additionalProperties > evals > Eval

|                           |              |
| ------------------------- | ------------ |
| **Type**                  | `object`     |
| **Required**              | No           |
| **Additional properties** | Not allowed  |
| **Defined in**            | #/$defs/Eval |

**Description:** An eval definition that declares how to assess LLM output quality. Evals run asynchronously and produce scores or metrics, unlike validators which run inline and block.

| Property                                                                            | Pattern | Type            | Deprecated | Definition           | Title/Description                                                                                                                                                                             |
| ----------------------------------------------------------------------------------- | ------- | --------------- | ---------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [id](#prompts_additionalProperties_evals_items_id )                               | No      | string          | No         | -                    | Unique identifier for this eval within its scope (prompt-level or pack-level).                                                                                                                |
| - [description](#prompts_additionalProperties_evals_items_description )             | No      | string          | No         | -                    | Human-readable description of what this eval measures and why it matters.                                                                                                                     |
| + [type](#prompts_additionalProperties_evals_items_type )                           | No      | string          | No         | -                    | The assertion type that determines how this eval is executed. Not an enum — runtimes define and register their own types.                                                                     |
| + [trigger](#prompts_additionalProperties_evals_items_trigger )                     | No      | string          | No         | -                    | When this eval should be triggered.                                                                                                                                                           |
| - [sample_percentage](#prompts_additionalProperties_evals_items_sample_percentage ) | No      | number          | No         | -                    | Percentage of turns or sessions to sample when trigger is sample_turns or sample_sessions. Ignored for other trigger types.                                                                   |
| - [enabled](#prompts_additionalProperties_evals_items_enabled )                     | No      | boolean         | No         | -                    | Whether this eval is active. Allows temporarily disabling evals without removing them.                                                                                                        |
| - [params](#prompts_additionalProperties_evals_items_params )                       | No      | object          | No         | -                    | Type-specific configuration for the eval. Structure depends on the eval type — runtimes interpret these based on the type field.                                                              |
| - [metric](#prompts_additionalProperties_evals_items_metric )                       | No      | object          | No         | In #/$defs/MetricDef | Prometheus-style metric declaration describing the output shape of this eval. Runtimes use this to expose results to monitoring systems.                                                      |
| - [threshold](#prompts_additionalProperties_evals_items_threshold )                 | No      | object          | No         | -                    | Pass/fail threshold for the eval score.                                                                                                                                                       |
| - [message](#prompts_additionalProperties_evals_items_message )                     | No      | string          | No         | -                    | Human-readable message describing the eval result or failure reason.                                                                                                                          |
| - [when](#prompts_additionalProperties_evals_items_when )                           | No      | object          | No         | -                    | Conditional expression that determines whether this eval runs for a given turn or session.                                                                                                    |
| - [groups](#prompts_additionalProperties_evals_items_groups )                       | No      | array of string | No         | -                    | Eval group tags for organizing and filtering evals.                                                                                                                                           |
| - [extensions](#prompts_additionalProperties_evals_items_extensions )               | No      | object          | No         | -                    | Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced. |

###### <a name="prompts_additionalProperties_evals_items_id"></a>7.1.12.1.1. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > id`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Unique identifier for this eval within its scope (prompt-level or pack-level).

**Examples:**

```json
"tone-check"
```

```json
"brand-consistency"
```

```json
"json_format"
```

| Restrictions   |   |
| -------------- | - |
| **Min length** | 1 |

###### <a name="prompts_additionalProperties_evals_items_description"></a>7.1.12.1.2. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Human-readable description of what this eval measures and why it matters.

###### <a name="prompts_additionalProperties_evals_items_type"></a>7.1.12.1.3. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > type`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** The assertion type that determines how this eval is executed. Not an enum — runtimes define and register their own types.

**Examples:**

```json
"llm_judge"
```

```json
"cosine_similarity"
```

```json
"regex"
```

```json
"contains"
```

```json
"json_valid"
```

| Restrictions   |   |
| -------------- | - |
| **Min length** | 1 |

###### <a name="prompts_additionalProperties_evals_items_trigger"></a>7.1.12.1.4. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > trigger`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** When this eval should be triggered.

**Examples:**

```json
"every_turn"
```

```json
"on_session_complete"
```

```json
"on_conversation_complete"
```

```json
"on_workflow_step"
```

```json
"sample_turns"
```

```json
"sample_sessions"
```

###### <a name="prompts_additionalProperties_evals_items_sample_percentage"></a>7.1.12.1.5. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > sample_percentage`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |
| **Default**  | `5`      |

**Description:** Percentage of turns or sessions to sample when trigger is sample_turns or sample_sessions. Ignored for other trigger types.

**Examples:**

```json
5
```

```json
10
```

```json
25
```

```json
50
```

| Restrictions |          |
| ------------ | -------- |
| **Minimum**  | &ge; 0   |
| **Maximum**  | &le; 100 |

###### <a name="prompts_additionalProperties_evals_items_enabled"></a>7.1.12.1.6. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > enabled`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `true`    |

**Description:** Whether this eval is active. Allows temporarily disabling evals without removing them.

###### <a name="prompts_additionalProperties_evals_items_params"></a>7.1.12.1.7. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > params`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Type-specific configuration for the eval. Structure depends on the eval type — runtimes interpret these based on the type field.

**Examples:**

```json
{
    "judge_prompt": "Rate the response tone on a scale of 1-5 for professionalism.",
    "model": "gpt-4o",
    "passing_score": 4
}
```

```json
{
    "patterns": [
        "hello",
        "welcome"
    ]
}
```

| Property                                                                     | Pattern | Type   | Deprecated | Definition | Title/Description |
| ---------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

###### <a name="prompts_additionalProperties_evals_items_metric"></a>7.1.12.1.8. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric`

|                           |                   |
| ------------------------- | ----------------- |
| **Type**                  | `object`          |
| **Required**              | No                |
| **Additional properties** | Any type allowed  |
| **Defined in**            | #/$defs/MetricDef |

**Description:** Prometheus-style metric declaration describing the output shape of this eval. Runtimes use this to expose results to monitoring systems.

| Property                                                                     | Pattern | Type             | Deprecated | Definition | Title/Description                                                                                    |
| ---------------------------------------------------------------------------- | ------- | ---------------- | ---------- | ---------- | ---------------------------------------------------------------------------------------------------- |
| + [name](#prompts_additionalProperties_evals_items_metric_name )             | No      | string           | No         | -          | Metric name. Should follow Prometheus naming conventions (snake_case, namespace prefix recommended). |
| + [type](#prompts_additionalProperties_evals_items_metric_type )             | No      | enum (of string) | No         | -          | Prometheus metric type that describes the value semantics.                                           |
| - [range](#prompts_additionalProperties_evals_items_metric_range )           | No      | object           | No         | -          | Optional value bounds. Useful for gauge metrics with known ranges.                                   |
| - - additionalProperties | No      | object           | No         | -          | -                                                                                                    |

###### <a name="prompts_additionalProperties_evals_items_metric_name"></a>7.1.12.1.8.1. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > name`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Metric name. Should follow Prometheus naming conventions (snake_case, namespace prefix recommended).

**Examples:**

```json
"promptpack_tone_score"
```

```json
"promptpack_brand_consistency"
```

```json
"promptpack_json_valid"
```

| Restrictions                      |                                                                                                                                                          |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-zA-Z_:][a-zA-Z0-9_:]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-zA-Z_%3A%5D%5Ba-zA-Z0-9_%3A%5D%2A%24&testString=%22promptpack_tone_score%22) |

###### <a name="prompts_additionalProperties_evals_items_metric_type"></a>7.1.12.1.8.2. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > type`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | Yes                |

**Description:** Prometheus metric type that describes the value semantics.

Must be one of:
* "gauge"
* "counter"
* "histogram"
* "boolean"

###### <a name="prompts_additionalProperties_evals_items_metric_range"></a>7.1.12.1.8.3. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > range`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Optional value bounds. Useful for gauge metrics with known ranges.

| Property                                                             | Pattern | Type   | Deprecated | Definition | Title/Description      |
| -------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ---------------------- |
| - [min](#prompts_additionalProperties_evals_items_metric_range_min ) | No      | number | No         | -          | Minimum expected value |
| - [max](#prompts_additionalProperties_evals_items_metric_range_max ) | No      | number | No         | -          | Maximum expected value |

###### <a name="prompts_additionalProperties_evals_items_metric_range_min"></a>7.1.12.1.8.3.1. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > range > min`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Minimum expected value

###### <a name="prompts_additionalProperties_evals_items_metric_range_max"></a>7.1.12.1.8.3.2. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > metric > range > max`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Maximum expected value

###### <a name="prompts_additionalProperties_evals_items_threshold"></a>7.1.12.1.9. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > threshold`

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | No          |
| **Additional properties** | Not allowed |

**Description:** Pass/fail threshold for the eval score.

| Property                                                                    | Pattern | Type   | Deprecated | Definition | Title/Description                       |
| --------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | --------------------------------------- |
| - [operator](#prompts_additionalProperties_evals_items_threshold_operator ) | No      | string | No         | -          | Comparison operator for the threshold.  |
| - [value](#prompts_additionalProperties_evals_items_threshold_value )       | No      | number | No         | -          | The threshold value to compare against. |

###### <a name="prompts_additionalProperties_evals_items_threshold_operator"></a>7.1.12.1.9.1. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > threshold > operator`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Comparison operator for the threshold.

**Examples:**

```json
"gte"
```

```json
"lte"
```

```json
"gt"
```

```json
"lt"
```

```json
"eq"
```

###### <a name="prompts_additionalProperties_evals_items_threshold_value"></a>7.1.12.1.9.2. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > threshold > value`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** The threshold value to compare against.

**Examples:**

```json
0.8
```

```json
4
```

```json
0.95
```

###### <a name="prompts_additionalProperties_evals_items_message"></a>7.1.12.1.10. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > message`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Human-readable message describing the eval result or failure reason.

**Examples:**

```json
"Tone score below threshold"
```

```json
"Response failed brand consistency check"
```

###### <a name="prompts_additionalProperties_evals_items_when"></a>7.1.12.1.11. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > when`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Conditional expression that determines whether this eval runs for a given turn or session.

**Examples:**

```json
{
    "has_variable": "customer_tier"
}
```

```json
{
    "turn_count_gte": 3
}
```

| Property                                                                   | Pattern | Type   | Deprecated | Definition | Title/Description |
| -------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

###### <a name="prompts_additionalProperties_evals_items_groups"></a>7.1.12.1.12. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > groups`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Eval group tags for organizing and filtering evals.

**Examples:**

```json
[
    "quality",
    "tone"
]
```

```json
[
    "safety",
    "compliance"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                        | Description |
| ---------------------------------------------------------------------- | ----------- |
| [groups items](#prompts_additionalProperties_evals_items_groups_items) | -           |

###### <a name="prompts_additionalProperties_evals_items_groups_items"></a>7.1.12.1.12.1. PromptPack Specification > prompts > additionalProperties > evals > evals items > groups > groups items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="prompts_additionalProperties_evals_items_extensions"></a>7.1.12.1.13. Property `PromptPack Specification > prompts > additionalProperties > evals > evals items > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced.

| Property                                                                         | Pattern | Type   | Deprecated | Definition | Title/Description |
| -------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

#### <a name="prompts_additionalProperties_provider"></a>7.1.13. Property `PromptPack Specification > prompts > additionalProperties > provider`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Key of the provider requirement (requires.providers[].key, RFC 0012) that runs this prompt. Absent means 'default'. The host binds the key to a concrete provider (RFC 0017).

**Examples:**

```json
"default"
```

```json
"triage"
```

```json
"drafter"
```

#### <a name="prompts_additionalProperties_tested_models"></a>7.1.14. Property `PromptPack Specification > prompts > additionalProperties > tested_models`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Model testing results documenting which models have been tested with this prompt and their performance

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                  | Description                                                                                                                   |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| [TestedModel](#prompts_additionalProperties_tested_models_items) | Testing results for a specific model. Documents which models have been tested with this prompt and their performance metrics. |

##### <a name="prompts_additionalProperties_tested_models_items"></a>7.1.14.1. PromptPack Specification > prompts > additionalProperties > tested_models > TestedModel

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Not allowed         |
| **Defined in**            | #/$defs/TestedModel |

**Description:** Testing results for a specific model. Documents which models have been tested with this prompt and their performance metrics.

| Property                                                                              | Pattern | Type   | Deprecated | Definition | Title/Description                                        |
| ------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | -------------------------------------------------------- |
| + [provider](#prompts_additionalProperties_tested_models_items_provider )             | No      | string | No         | -          | LLM provider name                                        |
| + [model](#prompts_additionalProperties_tested_models_items_model )                   | No      | string | No         | -          | Specific model identifier                                |
| + [date](#prompts_additionalProperties_tested_models_items_date )                     | No      | string | No         | -          | Date when the model was tested (YYYY-MM-DD)              |
| - [success_rate](#prompts_additionalProperties_tested_models_items_success_rate )     | No      | number | No         | -          | Success rate (0-1) from test runs                        |
| - [avg_tokens](#prompts_additionalProperties_tested_models_items_avg_tokens )         | No      | number | No         | -          | Average number of tokens used per response               |
| - [avg_cost](#prompts_additionalProperties_tested_models_items_avg_cost )             | No      | number | No         | -          | Average cost per execution in USD                        |
| - [avg_latency_ms](#prompts_additionalProperties_tested_models_items_avg_latency_ms ) | No      | number | No         | -          | Average response latency in milliseconds                 |
| - [notes](#prompts_additionalProperties_tested_models_items_notes )                   | No      | string | No         | -          | Additional notes about model performance or observations |

###### <a name="prompts_additionalProperties_tested_models_items_provider"></a>7.1.14.1.1. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > provider`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** LLM provider name

**Examples:**

```json
"openai"
```

```json
"anthropic"
```

```json
"azure"
```

```json
"bedrock"
```

###### <a name="prompts_additionalProperties_tested_models_items_model"></a>7.1.14.1.2. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > model`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Specific model identifier

**Examples:**

```json
"gpt-4"
```

```json
"gpt-3.5-turbo"
```

```json
"claude-3-opus"
```

```json
"claude-3-sonnet"
```

###### <a name="prompts_additionalProperties_tested_models_items_date"></a>7.1.14.1.3. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > date`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |
| **Format**   | `date`   |

**Description:** Date when the model was tested (YYYY-MM-DD)

**Examples:**

```json
"2025-10-31"
```

```json
"2025-12-01"
```

###### <a name="prompts_additionalProperties_tested_models_items_success_rate"></a>7.1.14.1.4. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > success_rate`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Success rate (0-1) from test runs

**Examples:**

```json
0.95
```

```json
0.87
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |
| **Maximum**  | &le; 1 |

###### <a name="prompts_additionalProperties_tested_models_items_avg_tokens"></a>7.1.14.1.5. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > avg_tokens`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Average number of tokens used per response

**Examples:**

```json
150
```

```json
500
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |

###### <a name="prompts_additionalProperties_tested_models_items_avg_cost"></a>7.1.14.1.6. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > avg_cost`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Average cost per execution in USD

**Examples:**

```json
0.0045
```

```json
0.012
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |

###### <a name="prompts_additionalProperties_tested_models_items_avg_latency_ms"></a>7.1.14.1.7. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > avg_latency_ms`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Average response latency in milliseconds

**Examples:**

```json
1200
```

```json
3500
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |

###### <a name="prompts_additionalProperties_tested_models_items_notes"></a>7.1.14.1.8. Property `PromptPack Specification > prompts > additionalProperties > tested_models > tested_models items > notes`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Additional notes about model performance or observations

#### <a name="prompts_additionalProperties_model_overrides"></a>7.1.15. Property `PromptPack Specification > prompts > additionalProperties > model_overrides`

|                           |                                                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                                  |
| **Required**              | No                                                                                                                        |
| **Additional properties** | [Each additional property must conform to the schema](#prompts_additionalProperties_model_overrides_additionalProperties) |

**Description:** Model-specific template modifications. Keys are model names (e.g., 'claude-3-opus', 'gpt-4'), values are override configurations.

| Property                                                                  | Pattern | Type   | Deprecated | Definition               | Title/Description                                                                                                         |
| ------------------------------------------------------------------------- | ------- | ------ | ---------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| - - additionalProperties | No      | object | No         | In #/$defs/ModelOverride | Model-specific template modifications. Allows customizing prompts for specific models without changing the base template. |

##### <a name="prompts_additionalProperties_model_overrides_additionalProperties"></a>7.1.15.1. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > ModelOverride`

|                           |                       |
| ------------------------- | --------------------- |
| **Type**                  | `object`              |
| **Required**              | No                    |
| **Additional properties** | Not allowed           |
| **Defined in**            | #/$defs/ModelOverride |

**Description:** Model-specific template modifications. Allows customizing prompts for specific models without changing the base template.

| Property                                                                                                               | Pattern | Type   | Deprecated | Definition                                                      | Title/Description                                                                          |
| ---------------------------------------------------------------------------------------------------------------------- | ------- | ------ | ---------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| - [system_template_prefix](#prompts_additionalProperties_model_overrides_additionalProperties_system_template_prefix ) | No      | string | No         | -                                                               | Text prepended to the system template for this model                                       |
| - [system_template_suffix](#prompts_additionalProperties_model_overrides_additionalProperties_system_template_suffix ) | No      | string | No         | -                                                               | Text appended to the system template for this model                                        |
| - [system_template](#prompts_additionalProperties_model_overrides_additionalProperties_system_template )               | No      | string | No         | -                                                               | Complete replacement system template for this model (overrides the base template entirely) |
| - [parameters](#prompts_additionalProperties_model_overrides_additionalProperties_parameters )                         | No      | object | No         | Same as [parameters](#prompts_additionalProperties_parameters ) | Model-specific parameter overrides                                                         |

###### <a name="prompts_additionalProperties_model_overrides_additionalProperties_system_template_prefix"></a>7.1.15.1.1. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > additionalProperties > system_template_prefix`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Text prepended to the system template for this model

**Examples:**

```json
"<thinking>\\n"
```

```json
"[Task]\\n"
```

###### <a name="prompts_additionalProperties_model_overrides_additionalProperties_system_template_suffix"></a>7.1.15.1.2. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > additionalProperties > system_template_suffix`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Text appended to the system template for this model

**Examples:**

```json
"\\n\\nBe concise and direct."
```

```json
"\\n</thinking>"
```

###### <a name="prompts_additionalProperties_model_overrides_additionalProperties_system_template"></a>7.1.15.1.3. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > additionalProperties > system_template`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Complete replacement system template for this model (overrides the base template entirely)

###### <a name="prompts_additionalProperties_model_overrides_additionalProperties_parameters"></a>7.1.15.1.4. Property `PromptPack Specification > prompts > additionalProperties > model_overrides > additionalProperties > parameters`

|                           |                                                        |
| ------------------------- | ------------------------------------------------------ |
| **Type**                  | `object`                                               |
| **Required**              | No                                                     |
| **Additional properties** | Not allowed                                            |
| **Same definition as**    | [parameters](#prompts_additionalProperties_parameters) |

**Description:** Model-specific parameter overrides

#### <a name="prompts_additionalProperties_media"></a>7.1.16. Property `PromptPack Specification > prompts > additionalProperties > media`

|                           |                                                                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                        |
| **Required**              | No                                                                                                              |
| **Additional properties** | [Each additional property must conform to the schema](#prompts_additionalProperties_media_additionalProperties) |
| **Defined in**            | #/$defs/MediaConfig                                                                                             |

**Description:** Multimodal content configuration for this prompt. Defines supported media types and validation rules.

| Property                                                                  | Pattern | Type            | Deprecated | Definition                | Title/Description                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------- | ------- | --------------- | ---------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [enabled](#prompts_additionalProperties_media_enabled )                 | No      | boolean         | No         | -                         | Whether multimodal content is enabled for this prompt                                                                                                                                                                                                                                                   |
| - [supported_types](#prompts_additionalProperties_media_supported_types ) | No      | array of string | No         | -                         | List of supported media types for this prompt. Common types include: image, audio, video, document, model3d, archive. Custom types are allowed - each type should have a corresponding configuration object (e.g., 'foo' type requires a 'foo' field with GenericMediaTypeConfig or a specific schema). |
| - [image](#prompts_additionalProperties_media_image )                     | No      | object          | No         | In #/$defs/ImageConfig    | Image-specific configuration and constraints                                                                                                                                                                                                                                                            |
| - [audio](#prompts_additionalProperties_media_audio )                     | No      | object          | No         | In #/$defs/AudioConfig    | Audio-specific configuration and constraints                                                                                                                                                                                                                                                            |
| - [video](#prompts_additionalProperties_media_video )                     | No      | object          | No         | In #/$defs/VideoConfig    | Video-specific configuration and constraints                                                                                                                                                                                                                                                            |
| - [document](#prompts_additionalProperties_media_document )               | No      | object          | No         | In #/$defs/DocumentConfig | Document-specific configuration and constraints (PDFs, CAD files, spreadsheets, etc.)                                                                                                                                                                                                                   |
| - [examples](#prompts_additionalProperties_media_examples )               | No      | array           | No         | -                         | Example multimodal messages showing how to use media with this prompt                                                                                                                                                                                                                                   |
| - - additionalProperties           | No      | Combination     | No         | -                         | -                                                                                                                                                                                                                                                                                                       |

##### <a name="prompts_additionalProperties_media_enabled"></a>7.1.16.1. Property `PromptPack Specification > prompts > additionalProperties > media > enabled`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | Yes       |

**Description:** Whether multimodal content is enabled for this prompt

##### <a name="prompts_additionalProperties_media_supported_types"></a>7.1.16.2. Property `PromptPack Specification > prompts > additionalProperties > media > supported_types`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** List of supported media types for this prompt. Common types include: image, audio, video, document, model3d, archive. Custom types are allowed - each type should have a corresponding configuration object (e.g., 'foo' type requires a 'foo' field with GenericMediaTypeConfig or a specific schema).

**Examples:**

```json
[
    "image"
]
```

```json
[
    "image",
    "audio"
]
```

```json
[
    "image",
    "audio",
    "video"
]
```

```json
[
    "document",
    "image"
]
```

```json
[
    "model3d",
    "document"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                    | Description |
| ---------------------------------------------------------------------------------- | ----------- |
| [supported_types items](#prompts_additionalProperties_media_supported_types_items) | -           |

###### <a name="prompts_additionalProperties_media_supported_types_items"></a>7.1.16.2.1. PromptPack Specification > prompts > additionalProperties > media > supported_types > supported_types items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

| Restrictions                      |                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-z0-9_]+$``` [Test](https://regex101.com/?regex=%5E%5Ba-z0-9_%5D%2B%24) |

##### <a name="prompts_additionalProperties_media_image"></a>7.1.16.3. Property `PromptPack Specification > prompts > additionalProperties > media > image`

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Not allowed         |
| **Defined in**            | #/$defs/ImageConfig |

**Description:** Image-specific configuration and constraints

| Property                                                                              | Pattern | Type            | Deprecated | Definition | Title/Description                                                                                                              |
| ------------------------------------------------------------------------------------- | ------- | --------------- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------ |
| - [max_size_mb](#prompts_additionalProperties_media_image_max_size_mb )               | No      | integer         | No         | -          | Maximum file size in megabytes                                                                                                 |
| - [allowed_formats](#prompts_additionalProperties_media_image_allowed_formats )       | No      | array of string | No         | -          | List of allowed image formats                                                                                                  |
| - [default_detail](#prompts_additionalProperties_media_image_default_detail )         | No      | string          | No         | -          | Default detail level for image processing. 'low' uses fewer tokens, 'high' provides more detail, 'auto' lets the model decide. |
| - [require_caption](#prompts_additionalProperties_media_image_require_caption )       | No      | boolean         | No         | -          | Whether image captions are required                                                                                            |
| - [max_images_per_msg](#prompts_additionalProperties_media_image_max_images_per_msg ) | No      | integer         | No         | -          | Maximum number of images allowed per message                                                                                   |

###### <a name="prompts_additionalProperties_media_image_max_size_mb"></a>7.1.16.3.1. Property `PromptPack Specification > prompts > additionalProperties > media > image > max_size_mb`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum file size in megabytes

**Examples:**

```json
10
```

```json
20
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="prompts_additionalProperties_media_image_allowed_formats"></a>7.1.16.3.2. Property `PromptPack Specification > prompts > additionalProperties > media > image > allowed_formats`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** List of allowed image formats

**Examples:**

```json
[
    "jpeg",
    "png",
    "webp"
]
```

```json
[
    "jpeg",
    "jpg",
    "png",
    "webp",
    "gif",
    "bmp"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                          | Description |
| ---------------------------------------------------------------------------------------- | ----------- |
| [allowed_formats items](#prompts_additionalProperties_media_image_allowed_formats_items) | -           |

###### <a name="prompts_additionalProperties_media_image_allowed_formats_items"></a>7.1.16.3.2.1. PromptPack Specification > prompts > additionalProperties > media > image > allowed_formats > allowed_formats items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="prompts_additionalProperties_media_image_default_detail"></a>7.1.16.3.3. Property `PromptPack Specification > prompts > additionalProperties > media > image > default_detail`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |
| **Default**  | `"auto"` |

**Description:** Default detail level for image processing. 'low' uses fewer tokens, 'high' provides more detail, 'auto' lets the model decide.

**Examples:**

```json
"low"
```

```json
"high"
```

```json
"auto"
```

###### <a name="prompts_additionalProperties_media_image_require_caption"></a>7.1.16.3.4. Property `PromptPack Specification > prompts > additionalProperties > media > image > require_caption`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** Whether image captions are required

###### <a name="prompts_additionalProperties_media_image_max_images_per_msg"></a>7.1.16.3.5. Property `PromptPack Specification > prompts > additionalProperties > media > image > max_images_per_msg`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum number of images allowed per message

**Examples:**

```json
1
```

```json
5
```

```json
10
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

##### <a name="prompts_additionalProperties_media_audio"></a>7.1.16.4. Property `PromptPack Specification > prompts > additionalProperties > media > audio`

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Not allowed         |
| **Defined in**            | #/$defs/AudioConfig |

**Description:** Audio-specific configuration and constraints

| Property                                                                          | Pattern | Type            | Deprecated | Definition | Title/Description                                       |
| --------------------------------------------------------------------------------- | ------- | --------------- | ---------- | ---------- | ------------------------------------------------------- |
| - [max_size_mb](#prompts_additionalProperties_media_audio_max_size_mb )           | No      | integer         | No         | -          | Maximum file size in megabytes                          |
| - [allowed_formats](#prompts_additionalProperties_media_audio_allowed_formats )   | No      | array of string | No         | -          | List of allowed audio formats                           |
| - [max_duration_sec](#prompts_additionalProperties_media_audio_max_duration_sec ) | No      | integer         | No         | -          | Maximum audio duration in seconds                       |
| - [require_metadata](#prompts_additionalProperties_media_audio_require_metadata ) | No      | boolean         | No         | -          | Whether audio metadata (title, description) is required |

###### <a name="prompts_additionalProperties_media_audio_max_size_mb"></a>7.1.16.4.1. Property `PromptPack Specification > prompts > additionalProperties > media > audio > max_size_mb`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum file size in megabytes

**Examples:**

```json
25
```

```json
50
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="prompts_additionalProperties_media_audio_allowed_formats"></a>7.1.16.4.2. Property `PromptPack Specification > prompts > additionalProperties > media > audio > allowed_formats`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** List of allowed audio formats

**Examples:**

```json
[
    "mp3",
    "wav",
    "ogg"
]
```

```json
[
    "mp3",
    "wav",
    "opus",
    "flac",
    "m4a",
    "aac",
    "ogg",
    "webm"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                          | Description |
| ---------------------------------------------------------------------------------------- | ----------- |
| [allowed_formats items](#prompts_additionalProperties_media_audio_allowed_formats_items) | -           |

###### <a name="prompts_additionalProperties_media_audio_allowed_formats_items"></a>7.1.16.4.2.1. PromptPack Specification > prompts > additionalProperties > media > audio > allowed_formats > allowed_formats items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="prompts_additionalProperties_media_audio_max_duration_sec"></a>7.1.16.4.3. Property `PromptPack Specification > prompts > additionalProperties > media > audio > max_duration_sec`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum audio duration in seconds

**Examples:**

```json
300
```

```json
600
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="prompts_additionalProperties_media_audio_require_metadata"></a>7.1.16.4.4. Property `PromptPack Specification > prompts > additionalProperties > media > audio > require_metadata`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** Whether audio metadata (title, description) is required

##### <a name="prompts_additionalProperties_media_video"></a>7.1.16.5. Property `PromptPack Specification > prompts > additionalProperties > media > video`

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Not allowed         |
| **Defined in**            | #/$defs/VideoConfig |

**Description:** Video-specific configuration and constraints

| Property                                                                          | Pattern | Type            | Deprecated | Definition | Title/Description                                       |
| --------------------------------------------------------------------------------- | ------- | --------------- | ---------- | ---------- | ------------------------------------------------------- |
| - [max_size_mb](#prompts_additionalProperties_media_video_max_size_mb )           | No      | integer         | No         | -          | Maximum file size in megabytes                          |
| - [allowed_formats](#prompts_additionalProperties_media_video_allowed_formats )   | No      | array of string | No         | -          | List of allowed video formats                           |
| - [max_duration_sec](#prompts_additionalProperties_media_video_max_duration_sec ) | No      | integer         | No         | -          | Maximum video duration in seconds                       |
| - [require_metadata](#prompts_additionalProperties_media_video_require_metadata ) | No      | boolean         | No         | -          | Whether video metadata (title, description) is required |

###### <a name="prompts_additionalProperties_media_video_max_size_mb"></a>7.1.16.5.1. Property `PromptPack Specification > prompts > additionalProperties > media > video > max_size_mb`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum file size in megabytes

**Examples:**

```json
100
```

```json
200
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="prompts_additionalProperties_media_video_allowed_formats"></a>7.1.16.5.2. Property `PromptPack Specification > prompts > additionalProperties > media > video > allowed_formats`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** List of allowed video formats

**Examples:**

```json
[
    "mp4",
    "webm"
]
```

```json
[
    "mp4",
    "webm",
    "mov",
    "avi",
    "mkv",
    "ogg"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                          | Description |
| ---------------------------------------------------------------------------------------- | ----------- |
| [allowed_formats items](#prompts_additionalProperties_media_video_allowed_formats_items) | -           |

###### <a name="prompts_additionalProperties_media_video_allowed_formats_items"></a>7.1.16.5.2.1. PromptPack Specification > prompts > additionalProperties > media > video > allowed_formats > allowed_formats items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="prompts_additionalProperties_media_video_max_duration_sec"></a>7.1.16.5.3. Property `PromptPack Specification > prompts > additionalProperties > media > video > max_duration_sec`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum video duration in seconds

**Examples:**

```json
600
```

```json
1200
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="prompts_additionalProperties_media_video_require_metadata"></a>7.1.16.5.4. Property `PromptPack Specification > prompts > additionalProperties > media > video > require_metadata`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** Whether video metadata (title, description) is required

##### <a name="prompts_additionalProperties_media_document"></a>7.1.16.6. Property `PromptPack Specification > prompts > additionalProperties > media > document`

|                           |                        |
| ------------------------- | ---------------------- |
| **Type**                  | `object`               |
| **Required**              | No                     |
| **Additional properties** | Not allowed            |
| **Defined in**            | #/$defs/DocumentConfig |

**Description:** Document-specific configuration and constraints (PDFs, CAD files, spreadsheets, etc.)

| Property                                                                             | Pattern | Type             | Deprecated | Definition | Title/Description                                                                                                                        |
| ------------------------------------------------------------------------------------ | ------- | ---------------- | ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| - [max_size_mb](#prompts_additionalProperties_media_document_max_size_mb )           | No      | integer          | No         | -          | Maximum file size in megabytes                                                                                                           |
| - [allowed_formats](#prompts_additionalProperties_media_document_allowed_formats )   | No      | array of string  | No         | -          | List of allowed document formats                                                                                                         |
| - [max_pages](#prompts_additionalProperties_media_document_max_pages )               | No      | integer          | No         | -          | Maximum number of pages/sheets for paginated documents                                                                                   |
| - [require_metadata](#prompts_additionalProperties_media_document_require_metadata ) | No      | boolean          | No         | -          | Whether document metadata (title, author, description) is required                                                                       |
| - [extraction_mode](#prompts_additionalProperties_media_document_extraction_mode )   | No      | enum (of string) | No         | -          | How to extract content from documents. 'text' extracts text only, 'structured' preserves formatting, 'raw' keeps original binary format. |

###### <a name="prompts_additionalProperties_media_document_max_size_mb"></a>7.1.16.6.1. Property `PromptPack Specification > prompts > additionalProperties > media > document > max_size_mb`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum file size in megabytes

**Examples:**

```json
50
```

```json
100
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="prompts_additionalProperties_media_document_allowed_formats"></a>7.1.16.6.2. Property `PromptPack Specification > prompts > additionalProperties > media > document > allowed_formats`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** List of allowed document formats

**Examples:**

```json
[
    "pdf",
    "docx"
]
```

```json
[
    "pdf",
    "step",
    "dwg"
]
```

```json
[
    "csv",
    "xlsx",
    "ods"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                             | Description |
| ------------------------------------------------------------------------------------------- | ----------- |
| [allowed_formats items](#prompts_additionalProperties_media_document_allowed_formats_items) | -           |

###### <a name="prompts_additionalProperties_media_document_allowed_formats_items"></a>7.1.16.6.2.1. PromptPack Specification > prompts > additionalProperties > media > document > allowed_formats > allowed_formats items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="prompts_additionalProperties_media_document_max_pages"></a>7.1.16.6.3. Property `PromptPack Specification > prompts > additionalProperties > media > document > max_pages`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum number of pages/sheets for paginated documents

**Examples:**

```json
50
```

```json
100
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="prompts_additionalProperties_media_document_require_metadata"></a>7.1.16.6.4. Property `PromptPack Specification > prompts > additionalProperties > media > document > require_metadata`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** Whether document metadata (title, author, description) is required

###### <a name="prompts_additionalProperties_media_document_extraction_mode"></a>7.1.16.6.5. Property `PromptPack Specification > prompts > additionalProperties > media > document > extraction_mode`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |
| **Default**  | `"text"`           |

**Description:** How to extract content from documents. 'text' extracts text only, 'structured' preserves formatting, 'raw' keeps original binary format.

**Examples:**

```json
"text"
```

```json
"structured"
```

Must be one of:
* "text"
* "structured"
* "raw"

##### <a name="prompts_additionalProperties_media_examples"></a>7.1.16.7. Property `PromptPack Specification > prompts > additionalProperties > media > examples`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Example multimodal messages showing how to use media with this prompt

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                         | Description                                                                     |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [MultimodalExample](#prompts_additionalProperties_media_examples_items) | Example multimodal message demonstrating how to use media content with a prompt |

###### <a name="prompts_additionalProperties_media_examples_items"></a>7.1.16.7.1. PromptPack Specification > prompts > additionalProperties > media > examples > MultimodalExample

|                           |                           |
| ------------------------- | ------------------------- |
| **Type**                  | `object`                  |
| **Required**              | No                        |
| **Additional properties** | Not allowed               |
| **Defined in**            | #/$defs/MultimodalExample |

**Description:** Example multimodal message demonstrating how to use media content with a prompt

| Property                                                                         | Pattern | Type             | Deprecated | Definition | Title/Description                              |
| -------------------------------------------------------------------------------- | ------- | ---------------- | ---------- | ---------- | ---------------------------------------------- |
| + [name](#prompts_additionalProperties_media_examples_items_name )               | No      | string           | No         | -          | Name identifying this example                  |
| - [description](#prompts_additionalProperties_media_examples_items_description ) | No      | string           | No         | -          | Description of what this example demonstrates  |
| + [role](#prompts_additionalProperties_media_examples_items_role )               | No      | enum (of string) | No         | -          | Message role (typically 'user' or 'assistant') |
| + [parts](#prompts_additionalProperties_media_examples_items_parts )             | No      | array            | No         | -          | Message content parts (text and/or media)      |

###### <a name="prompts_additionalProperties_media_examples_items_name"></a>7.1.16.7.1.1. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > name`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Name identifying this example

**Examples:**

```json
"image-analysis"
```

```json
"audio-transcription"
```

###### <a name="prompts_additionalProperties_media_examples_items_description"></a>7.1.16.7.1.2. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Description of what this example demonstrates

###### <a name="prompts_additionalProperties_media_examples_items_role"></a>7.1.16.7.1.3. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > role`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | Yes                |

**Description:** Message role (typically 'user' or 'assistant')

**Example:**

```json
"user"
```

Must be one of:
* "user"
* "assistant"
* "system"

###### <a name="prompts_additionalProperties_media_examples_items_parts"></a>7.1.16.7.1.4. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | Yes     |

**Description:** Message content parts (text and/or media)

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | 1                  |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                               | Description                                                              |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [ContentPart](#prompts_additionalProperties_media_examples_items_parts_items) | A single content part within a multimodal message. Can be text or media. |

###### <a name="prompts_additionalProperties_media_examples_items_parts_items"></a>7.1.16.7.1.4.1. PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > ContentPart

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Not allowed         |
| **Defined in**            | #/$defs/ContentPart |

**Description:** A single content part within a multimodal message. Can be text or media.

| Property                                                                         | Pattern | Type   | Deprecated | Definition                | Title/Description                                                                                                            |
| -------------------------------------------------------------------------------- | ------- | ------ | ---------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| + [type](#prompts_additionalProperties_media_examples_items_parts_items_type )   | No      | string | No         | -                         | Type of content part. Common types include: text, image, audio, video, document. Custom types are allowed for extensibility. |
| - [text](#prompts_additionalProperties_media_examples_items_parts_items_text )   | No      | string | No         | -                         | Text content (required when type is 'text')                                                                                  |
| - [media](#prompts_additionalProperties_media_examples_items_parts_items_media ) | No      | object | No         | In #/$defs/MediaReference | Media reference (required when type is 'image', 'audio', or 'video')                                                         |

###### <a name="prompts_additionalProperties_media_examples_items_parts_items_type"></a>7.1.16.7.1.4.1.1. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > type`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Type of content part. Common types include: text, image, audio, video, document. Custom types are allowed for extensibility.

**Examples:**

```json
"text"
```

```json
"image"
```

```json
"audio"
```

```json
"document"
```

| Restrictions                      |                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-z0-9_]+$``` [Test](https://regex101.com/?regex=%5E%5Ba-z0-9_%5D%2B%24&testString=%22text%22) |

###### <a name="prompts_additionalProperties_media_examples_items_parts_items_text"></a>7.1.16.7.1.4.1.2. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > text`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Text content (required when type is 'text')

**Examples:**

```json
"What's in this image?"
```

```json
"Describe the scene"
```

###### <a name="prompts_additionalProperties_media_examples_items_parts_items_media"></a>7.1.16.7.1.4.1.3. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media`

|                           |                        |
| ------------------------- | ---------------------- |
| **Type**                  | `object`               |
| **Required**              | No                     |
| **Additional properties** | Not allowed            |
| **Defined in**            | #/$defs/MediaReference |

**Description:** Media reference (required when type is 'image', 'audio', or 'video')

| Property                                                                                       | Pattern | Type             | Deprecated | Definition | Title/Description                                                                           |
| ---------------------------------------------------------------------------------------------- | ------- | ---------------- | ---------- | ---------- | ------------------------------------------------------------------------------------------- |
| - [file_path](#prompts_additionalProperties_media_examples_items_parts_items_media_file_path ) | No      | string           | No         | -          | Path to media file (relative to pack or absolute). Validated at compile time.               |
| - [url](#prompts_additionalProperties_media_examples_items_parts_items_media_url )             | No      | string           | No         | -          | URL to media file. Must be publicly accessible or require authentication.                   |
| - [base64](#prompts_additionalProperties_media_examples_items_parts_items_media_base64 )       | No      | string           | No         | -          | Base64-encoded media data. Use for small files or when embedding is preferred.              |
| + [mime_type](#prompts_additionalProperties_media_examples_items_parts_items_media_mime_type ) | No      | string           | No         | -          | MIME type of the media file                                                                 |
| - [detail](#prompts_additionalProperties_media_examples_items_parts_items_media_detail )       | No      | enum (of string) | No         | -          | Detail level for image processing (images only). Overrides default_detail from ImageConfig. |
| - [caption](#prompts_additionalProperties_media_examples_items_parts_items_media_caption )     | No      | string           | No         | -          | Caption or description for the media                                                        |

###### <a name="prompts_additionalProperties_media_examples_items_parts_items_media_file_path"></a>7.1.16.7.1.4.1.3.1. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > file_path`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Path to media file (relative to pack or absolute). Validated at compile time.

**Examples:**

```json
"images/photo.jpg"
```

```json
"./media/audio.mp3"
```

###### <a name="prompts_additionalProperties_media_examples_items_parts_items_media_url"></a>7.1.16.7.1.4.1.3.2. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > url`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |
| **Format**   | `uri`    |

**Description:** URL to media file. Must be publicly accessible or require authentication.

**Examples:**

```json
"https://example.com/image.jpg"
```

```json
"https://cdn.example.com/video.mp4"
```

###### <a name="prompts_additionalProperties_media_examples_items_parts_items_media_base64"></a>7.1.16.7.1.4.1.3.3. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > base64`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Base64-encoded media data. Use for small files or when embedding is preferred.

**Example:**

```json
"iVBORw0KGgoAAAANSUhEUgAAAAUA..."
```

###### <a name="prompts_additionalProperties_media_examples_items_parts_items_media_mime_type"></a>7.1.16.7.1.4.1.3.4. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > mime_type`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** MIME type of the media file

**Examples:**

```json
"image/jpeg"
```

```json
"image/png"
```

```json
"audio/mp3"
```

```json
"video/mp4"
```

###### <a name="prompts_additionalProperties_media_examples_items_parts_items_media_detail"></a>7.1.16.7.1.4.1.3.5. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > detail`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |

**Description:** Detail level for image processing (images only). Overrides default_detail from ImageConfig.

**Example:**

```json
"high"
```

Must be one of:
* "low"
* "high"
* "auto"

###### <a name="prompts_additionalProperties_media_examples_items_parts_items_media_caption"></a>7.1.16.7.1.4.1.3.6. Property `PromptPack Specification > prompts > additionalProperties > media > examples > examples items > parts > parts items > media > caption`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Caption or description for the media

**Examples:**

```json
"Product photo"
```

```json
"Customer's voice recording"
```

##### <a name="prompts_additionalProperties_media_additionalProperties"></a>7.1.16.8. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `combining`      |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

| One of(Option)                                                                              |
| ------------------------------------------------------------------------------------------- |
| [ImageConfig](#prompts_additionalProperties_media_additionalProperties_oneOf_i0)            |
| [AudioConfig](#prompts_additionalProperties_media_additionalProperties_oneOf_i1)            |
| [VideoConfig](#prompts_additionalProperties_media_additionalProperties_oneOf_i2)            |
| [DocumentConfig](#prompts_additionalProperties_media_additionalProperties_oneOf_i3)         |
| [GenericMediaTypeConfig](#prompts_additionalProperties_media_additionalProperties_oneOf_i4) |

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i0"></a>7.1.16.8.1. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > ImageConfig`

|                           |                                                    |
| ------------------------- | -------------------------------------------------- |
| **Type**                  | `object`                                           |
| **Required**              | No                                                 |
| **Additional properties** | Not allowed                                        |
| **Same definition as**    | [image](#prompts_additionalProperties_media_image) |

**Description:** Configuration and validation rules for image content

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i1"></a>7.1.16.8.2. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > AudioConfig`

|                           |                                                    |
| ------------------------- | -------------------------------------------------- |
| **Type**                  | `object`                                           |
| **Required**              | No                                                 |
| **Additional properties** | Not allowed                                        |
| **Same definition as**    | [audio](#prompts_additionalProperties_media_audio) |

**Description:** Configuration and validation rules for audio content

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i2"></a>7.1.16.8.3. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > VideoConfig`

|                           |                                                    |
| ------------------------- | -------------------------------------------------- |
| **Type**                  | `object`                                           |
| **Required**              | No                                                 |
| **Additional properties** | Not allowed                                        |
| **Same definition as**    | [video](#prompts_additionalProperties_media_video) |

**Description:** Configuration and validation rules for video content

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i3"></a>7.1.16.8.4. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > DocumentConfig`

|                           |                                                          |
| ------------------------- | -------------------------------------------------------- |
| **Type**                  | `object`                                                 |
| **Required**              | No                                                       |
| **Additional properties** | Not allowed                                              |
| **Same definition as**    | [document](#prompts_additionalProperties_media_document) |

**Description:** Configuration and validation rules for document content (PDFs, CAD files, spreadsheets, etc.)

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i4"></a>7.1.16.8.5. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > GenericMediaTypeConfig`

|                           |                                |
| ------------------------- | ------------------------------ |
| **Type**                  | `object`                       |
| **Required**              | No                             |
| **Additional properties** | Any type allowed               |
| **Defined in**            | #/$defs/GenericMediaTypeConfig |

**Description:** Generic configuration for custom media types. Use this for types not covered by specific configs (ImageConfig, AudioConfig, etc.). Provides common validation properties that apply to most media types.

| Property                                                                                                    | Pattern | Type            | Deprecated | Definition | Title/Description                                                                        |
| ----------------------------------------------------------------------------------------------------------- | ------- | --------------- | ---------- | ---------- | ---------------------------------------------------------------------------------------- |
| - [max_size_mb](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_max_size_mb )             | No      | integer         | No         | -          | Maximum file size in megabytes                                                           |
| - [allowed_formats](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_allowed_formats )     | No      | array of string | No         | -          | List of allowed file formats/extensions                                                  |
| - [require_metadata](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_require_metadata )   | No      | boolean         | No         | -          | Whether metadata is required for this media type                                         |
| - [validation_params](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_validation_params ) | No      | object          | No         | -          | Custom validation parameters specific to this media type. Structure depends on the type. |
| - - additionalProperties               | No      | object          | No         | -          | -                                                                                        |

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i4_max_size_mb"></a>7.1.16.8.5.1. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > max_size_mb`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum file size in megabytes

**Examples:**

```json
10
```

```json
50
```

```json
100
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i4_allowed_formats"></a>7.1.16.8.5.2. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > allowed_formats`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** List of allowed file formats/extensions

**Examples:**

```json
[
    "obj",
    "fbx",
    "gltf"
]
```

```json
[
    "zip",
    "tar"
]
```

```json
[
    "stl",
    "ply"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                                                  | Description |
| ---------------------------------------------------------------------------------------------------------------- | ----------- |
| [allowed_formats items](#prompts_additionalProperties_media_additionalProperties_oneOf_i4_allowed_formats_items) | -           |

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i4_allowed_formats_items"></a>7.1.16.8.5.2.1. PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > allowed_formats > allowed_formats items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i4_require_metadata"></a>7.1.16.8.5.3. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > require_metadata`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** Whether metadata is required for this media type

###### <a name="prompts_additionalProperties_media_additionalProperties_oneOf_i4_validation_params"></a>7.1.16.8.5.4. Property `PromptPack Specification > prompts > additionalProperties > media > additionalProperties > oneOf > item 4 > validation_params`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Custom validation parameters specific to this media type. Structure depends on the type.

**Examples:**

```json
{
    "max_vertices": 100000,
    "require_textures": false
}
```

```json
{
    "compression": "gzip",
    "max_entries": 1000
}
```

| Property                                                                                                        | Pattern | Type   | Deprecated | Definition | Title/Description |
| --------------------------------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

#### <a name="prompts_additionalProperties_extensions"></a>7.1.17. Property `PromptPack Specification > prompts > additionalProperties > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced.

| Property                                                             | Pattern | Type   | Deprecated | Definition | Title/Description |
| -------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

## <a name="fragments"></a>8. Property `PromptPack Specification > fragments`

|                           |                                                                                        |
| ------------------------- | -------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                               |
| **Required**              | No                                                                                     |
| **Additional properties** | [Each additional property must conform to the schema](#fragments_additionalProperties) |

**Description:** Shared template fragments that can be referenced by any prompt in the pack. Fragments are reusable text blocks resolved at compile time. Keys are fragment names, values are fragment content.

**Example:**

```json
{
    "customer_context": "Customer: {{customer_name}}\\nIssue: {{issue}}",
    "greeting": "Hello! How can I help you today?"
}
```

| Property                               | Pattern | Type   | Deprecated | Definition | Title/Description |
| -------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | string | No         | -          | -                 |

### <a name="fragments_additionalProperties"></a>8.1. Property `PromptPack Specification > fragments > additionalProperties`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

## <a name="tools"></a>9. Property `PromptPack Specification > tools`

|                           |                                                                                    |
| ------------------------- | ---------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                           |
| **Required**              | No                                                                                 |
| **Additional properties** | [Each additional property must conform to the schema](#tools_additionalProperties) |

**Description:** Tool definitions that can be referenced by prompts. Tools enable the LLM to call external functions. Keys are tool names, values are tool specifications following the JSON Schema for function calling.

| Property                           | Pattern | Type   | Deprecated | Definition      | Title/Description                                                                                                                                  |
| ---------------------------------- | ------- | ------ | ---------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| - - additionalProperties | No      | object | No         | In #/$defs/Tool | A tool definition following OpenAI's function calling format. Tools enable the LLM to call external functions to retrieve data or perform actions. |

### <a name="tools_additionalProperties"></a>9.1. Property `PromptPack Specification > tools > Tool`

|                           |              |
| ------------------------- | ------------ |
| **Type**                  | `object`     |
| **Required**              | No           |
| **Additional properties** | Not allowed  |
| **Defined in**            | #/$defs/Tool |

**Description:** A tool definition following OpenAI's function calling format. Tools enable the LLM to call external functions to retrieve data or perform actions.

| Property                                                    | Pattern | Type   | Deprecated | Definition             | Title/Description                                                                                       |
| ----------------------------------------------------------- | ------- | ------ | ---------- | ---------------------- | ------------------------------------------------------------------------------------------------------- |
| + [name](#tools_additionalProperties_name )                 | No      | string | No         | -                      | Tool name used for referencing and calling                                                              |
| + [description](#tools_additionalProperties_description )   | No      | string | No         | -                      | Clear description of what the tool does. The LLM uses this to decide when to call the tool.             |
| - [parameters](#tools_additionalProperties_parameters )     | No      | object | No         | -                      | JSON Schema defining the tool's parameters. Follows JSON Schema specification.                          |
| - [action_scope](#tools_additionalProperties_action_scope ) | No      | object | No         | In #/$defs/ActionScope | What this tool can affect (RFC 0013). Describes consequence; does not gate anything.                    |
| - [extensions](#tools_additionalProperties_extensions )     | No      | object | No         | -                      | Opaque annotations about this tool. Never interpreted by this specification. Keys SHOULD be namespaced. |

#### <a name="tools_additionalProperties_name"></a>9.1.1. Property `PromptPack Specification > tools > additionalProperties > name`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Tool name used for referencing and calling

**Examples:**

```json
"lookup_order"
```

```json
"create_ticket"
```

```json
"search_database"
```

| Restrictions                      |                                                                                                                                         |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-zA-Z_][a-zA-Z0-9_]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-zA-Z_%5D%5Ba-zA-Z0-9_%5D%2A%24&testString=%22lookup_order%22) |

#### <a name="tools_additionalProperties_description"></a>9.1.2. Property `PromptPack Specification > tools > additionalProperties > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Clear description of what the tool does. The LLM uses this to decide when to call the tool.

**Examples:**

```json
"Look up order details by order ID"
```

```json
"Create a support ticket with title, description, and priority"
```

| Restrictions   |   |
| -------------- | - |
| **Min length** | 1 |

#### <a name="tools_additionalProperties_parameters"></a>9.1.3. Property `PromptPack Specification > tools > additionalProperties > parameters`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** JSON Schema defining the tool's parameters. Follows JSON Schema specification.

| Property                                                           | Pattern | Type             | Deprecated | Definition | Title/Description                    |
| ------------------------------------------------------------------ | ------- | ---------------- | ---------- | ---------- | ------------------------------------ |
| + [type](#tools_additionalProperties_parameters_type )             | No      | enum (of string) | No         | -          | Must be 'object' for tool parameters |
| + [properties](#tools_additionalProperties_parameters_properties ) | No      | object           | No         | -          | Parameter definitions                |
| - [required](#tools_additionalProperties_parameters_required )     | No      | array of string  | No         | -          | List of required parameter names     |

##### <a name="tools_additionalProperties_parameters_type"></a>9.1.3.1. Property `PromptPack Specification > tools > additionalProperties > parameters > type`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | Yes                |

**Description:** Must be 'object' for tool parameters

Must be one of:
* "object"

##### <a name="tools_additionalProperties_parameters_properties"></a>9.1.3.2. Property `PromptPack Specification > tools > additionalProperties > parameters > properties`

|                           |                                                                                                                               |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                                      |
| **Required**              | Yes                                                                                                                           |
| **Additional properties** | [Each additional property must conform to the schema](#tools_additionalProperties_parameters_properties_additionalProperties) |

**Description:** Parameter definitions

| Property                                                                      | Pattern | Type   | Deprecated | Definition | Title/Description |
| ----------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

###### <a name="tools_additionalProperties_parameters_properties_additionalProperties"></a>9.1.3.2.1. Property `PromptPack Specification > tools > additionalProperties > parameters > properties > additionalProperties`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

##### <a name="tools_additionalProperties_parameters_required"></a>9.1.3.3. Property `PromptPack Specification > tools > additionalProperties > parameters > required`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** List of required parameter names

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                         | Description |
| ----------------------------------------------------------------------- | ----------- |
| [required items](#tools_additionalProperties_parameters_required_items) | -           |

###### <a name="tools_additionalProperties_parameters_required_items"></a>9.1.3.3.1. PromptPack Specification > tools > additionalProperties > parameters > required > required items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

#### <a name="tools_additionalProperties_action_scope"></a>9.1.4. Property `PromptPack Specification > tools > additionalProperties > action_scope`

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Not allowed         |
| **Defined in**            | #/$defs/ActionScope |

**Description:** What this tool can affect (RFC 0013). Describes consequence; does not gate anything.

| Property                                                                   | Pattern | Type             | Deprecated | Definition | Title/Description                                                                                                                                                                                                                       |
| -------------------------------------------------------------------------- | ------- | ---------------- | ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [effect](#tools_additionalProperties_action_scope_effect )               | No      | enum (of string) | No         | -          | 'read': retrieves, changes nothing. 'write': changes state the operator controls. 'external': causes an effect outside the operator's systems (implies write).                                                                          |
| - [reversibility](#tools_additionalProperties_action_scope_reversibility ) | No      | enum (of string) | No         | -          | 'reversible': the prior state can be restored. 'compensable': it cannot, but a defined compensating action limits the harm. 'irreversible': nothing restores the state and nothing compensates. Declare against the world, not the API. |
| - [data_classes](#tools_additionalProperties_action_scope_data_classes )   | No      | array of string  | No         | -          | Classes of data the tool touches, as vocabulary terms or free strings.                                                                                                                                                                  |
| - [extensions](#tools_additionalProperties_action_scope_extensions )       | No      | object           | No         | -          | Opaque annotations about this tool's consequence — a blast radius, a severity score, anything that qualifies what it affects. Never interpreted by this specification. Keys SHOULD be namespaced.                                       |

##### <a name="tools_additionalProperties_action_scope_effect"></a>9.1.4.1. Property `PromptPack Specification > tools > additionalProperties > action_scope > effect`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |

**Description:** 'read': retrieves, changes nothing. 'write': changes state the operator controls. 'external': causes an effect outside the operator's systems (implies write).

Must be one of:
* "read"
* "write"
* "external"

##### <a name="tools_additionalProperties_action_scope_reversibility"></a>9.1.4.2. Property `PromptPack Specification > tools > additionalProperties > action_scope > reversibility`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |

**Description:** 'reversible': the prior state can be restored. 'compensable': it cannot, but a defined compensating action limits the harm. 'irreversible': nothing restores the state and nothing compensates. Declare against the world, not the API.

Must be one of:
* "reversible"
* "compensable"
* "irreversible"

##### <a name="tools_additionalProperties_action_scope_data_classes"></a>9.1.4.3. Property `PromptPack Specification > tools > additionalProperties > action_scope > data_classes`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Classes of data the tool touches, as vocabulary terms or free strings.

**Example:**

```json
[
    "dpv:FinancialData"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                   | Description |
| --------------------------------------------------------------------------------- | ----------- |
| [data_classes items](#tools_additionalProperties_action_scope_data_classes_items) | -           |

###### <a name="tools_additionalProperties_action_scope_data_classes_items"></a>9.1.4.3.1. PromptPack Specification > tools > additionalProperties > action_scope > data_classes > data_classes items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

##### <a name="tools_additionalProperties_action_scope_extensions"></a>9.1.4.4. Property `PromptPack Specification > tools > additionalProperties > action_scope > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque annotations about this tool's consequence — a blast radius, a severity score, anything that qualifies what it affects. Never interpreted by this specification. Keys SHOULD be namespaced.

**Example:**

```json
{
    "acme.example/blast-radius": "fleet"
}
```

| Property                                                                        | Pattern | Type   | Deprecated | Definition | Title/Description |
| ------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

#### <a name="tools_additionalProperties_extensions"></a>9.1.5. Property `PromptPack Specification > tools > additionalProperties > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque annotations about this tool. Never interpreted by this specification. Keys SHOULD be namespaced.

**Example:**

```json
{
    "acme.example/approver-group": "platform-security-oncall"
}
```

| Property                                                           | Pattern | Type   | Deprecated | Definition | Title/Description |
| ------------------------------------------------------------------ | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

## <a name="metadata"></a>10. Property `PromptPack Specification > metadata`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Optional pack-level metadata for categorization, discovery, and operational planning.

| Property                                    | Pattern | Type            | Deprecated | Definition            | Title/Description                                              |
| ------------------------------------------- | ------- | --------------- | ---------- | --------------------- | -------------------------------------------------------------- |
| - [domain](#metadata_domain )               | No      | string          | No         | -                     | Domain or category for this pack                               |
| - [language](#metadata_language )           | No      | string          | No         | -                     | Primary language code (ISO 639-1)                              |
| - [tags](#metadata_tags )                   | No      | array of string | No         | -                     | Tags for categorization and discovery                          |
| - [cost_estimate](#metadata_cost_estimate ) | No      | object          | No         | -                     | Cost estimation for using this pack                            |
| - [governance](#metadata_governance )       | No      | object          | No         | In #/$defs/Governance | Governance facts about the agent this pack defines (RFC 0013). |
| - - additionalProperties       | No      | object          | No         | -                     | -                                                              |

### <a name="metadata_domain"></a>10.1. Property `PromptPack Specification > metadata > domain`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Domain or category for this pack

**Examples:**

```json
"customer-service"
```

```json
"healthcare"
```

```json
"finance"
```

### <a name="metadata_language"></a>10.2. Property `PromptPack Specification > metadata > language`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Primary language code (ISO 639-1)

**Examples:**

```json
"en"
```

```json
"es"
```

```json
"fr"
```

| Restrictions                      |                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-z]{2}$``` [Test](https://regex101.com/?regex=%5E%5Ba-z%5D%7B2%7D%24&testString=%22en%22) |

### <a name="metadata_tags"></a>10.3. Property `PromptPack Specification > metadata > tags`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Tags for categorization and discovery

**Example:**

```json
[
    "support",
    "sales",
    "technical"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be    | Description |
| ---------------------------------- | ----------- |
| [tags items](#metadata_tags_items) | -           |

#### <a name="metadata_tags_items"></a>10.3.1. PromptPack Specification > metadata > tags > tags items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

### <a name="metadata_cost_estimate"></a>10.4. Property `PromptPack Specification > metadata > cost_estimate`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Cost estimation for using this pack

| Property                                                | Pattern | Type   | Deprecated | Definition | Title/Description                 |
| ------------------------------------------------------- | ------- | ------ | ---------- | ---------- | --------------------------------- |
| - [min_cost_usd](#metadata_cost_estimate_min_cost_usd ) | No      | number | No         | -          | Minimum cost per execution in USD |
| - [max_cost_usd](#metadata_cost_estimate_max_cost_usd ) | No      | number | No         | -          | Maximum cost per execution in USD |
| - [avg_cost_usd](#metadata_cost_estimate_avg_cost_usd ) | No      | number | No         | -          | Average cost per execution in USD |

#### <a name="metadata_cost_estimate_min_cost_usd"></a>10.4.1. Property `PromptPack Specification > metadata > cost_estimate > min_cost_usd`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Minimum cost per execution in USD

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |

#### <a name="metadata_cost_estimate_max_cost_usd"></a>10.4.2. Property `PromptPack Specification > metadata > cost_estimate > max_cost_usd`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Maximum cost per execution in USD

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |

#### <a name="metadata_cost_estimate_avg_cost_usd"></a>10.4.3. Property `PromptPack Specification > metadata > cost_estimate > avg_cost_usd`

|              |          |
| ------------ | -------- |
| **Type**     | `number` |
| **Required** | No       |

**Description:** Average cost per execution in USD

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 0 |

### <a name="metadata_governance"></a>10.5. Property `PromptPack Specification > metadata > governance`

|                           |                    |
| ------------------------- | ------------------ |
| **Type**                  | `object`           |
| **Required**              | No                 |
| **Additional properties** | Not allowed        |
| **Defined in**            | #/$defs/Governance |

**Description:** Governance facts about the agent this pack defines (RFC 0013).

| Property                                                                             | Pattern | Type             | Deprecated | Definition | Title/Description                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------ | ------- | ---------------- | ---------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [vocabularies](#metadata_governance_vocabularies )                                 | No      | object           | No         | -          | Prefix to IRI map for CURIE values used in this block. The dpv, eu-aiact and ai prefixes are well-known defaults and need not be declared.                                                                                                                                                                                                                                                                                                                        |
| - [intended_purpose](#metadata_governance_intended_purpose )                         | No      | string           | No         | -          | What the agent is built to do, stated by its author. Free text.                                                                                                                                                                                                                                                                                                                                                                                                   |
| - [foreseeable_misuse](#metadata_governance_foreseeable_misuse )                     | No      | array of string  | No         | -          | Uses the author considers out of bounds and reasonably foreseeable.                                                                                                                                                                                                                                                                                                                                                                                               |
| - [autonomy_level](#metadata_governance_autonomy_level )                             | No      | enum (of string) | No         | -          | How far the agent acts without a human in the loop, as designed and tested. 'suggests': produces output, a human performs any action. 'acts_with_approval': acts, but each consequential action is approved first. 'acts_with_oversight': acts on its own, a human monitors and can intervene or reverse. 'acts_autonomously': acts without a human in the loop.                                                                                                  |
| - [accountable_owner](#metadata_governance_accountable_owner )                       | No      | string           | No         | -          | The role, team or function answerable for this agent. Prefer a durable identifier over a named individual.                                                                                                                                                                                                                                                                                                                                                        |
| - [operator_role](#metadata_governance_operator_role )                               | No      | string           | No         | -          | The declaring organisation's role for this agent, as a vocabulary term or free string.                                                                                                                                                                                                                                                                                                                                                                            |
| - [risk_classification](#metadata_governance_risk_classification )                   | No      | string           | No         | -          | The risk classification assigned to this agent, as a vocabulary term or free string. A namespaced term carries both the framework and the value, so no separate framework field is needed; a second classification under another framework belongs in extensions.                                                                                                                                                                                                 |
| - [intended_deployment_contexts](#metadata_governance_intended_deployment_contexts ) | No      | array of string  | No         | -          | Sectors or settings the agent is built for, as vocabulary terms or free strings. Distinct from metadata.domain, which is a discovery tag.                                                                                                                                                                                                                                                                                                                         |
| - [capabilities](#metadata_governance_capabilities )                                 | No      | array of string  | No         | -          | Capabilities the agent exercises, as vocabulary terms or free strings. Some capabilities carry obligations regardless of sector, so this is not covered by intended_deployment_contexts.                                                                                                                                                                                                                                                                          |
| - [approved_environments](#metadata_governance_approved_environments )               | No      | array of string  | No         | -          | Environments this pack has been cleared to run in. Open strings, because environment names are organisation-specific. Absence means undeclared, not cleared everywhere and not cleared nowhere.                                                                                                                                                                                                                                                                   |
| - [requires_ai_disclosure](#metadata_governance_requires_ai_disclosure )             | No      | boolean          | No         | -          | Whether the agent must disclose that it is an AI to the people interacting with it. The runtime decides which of its interfaces this applies to.                                                                                                                                                                                                                                                                                                                  |
| - [extensions](#metadata_governance_extensions )                                     | No      | object           | No         | -          | Opaque annotations for external tooling. Never interpreted by this specification. Keys SHOULD be namespaced.                                                                                                                                                                                                                                                                                                                                                      |
| - [independent_of](#metadata_governance_independent_of )                             | No      | object           | No         | -          | Requires that whatever produces this agent's input does not share the listed properties with it (RFC 0016). A deployment requirement the runtime resolves against the composition it is running, not a reference to another agent. 'accountable_owner' expresses organisational independence, which is how a pack states segregation of duties; the other axes are technical independence — a quality control against correlated failure, not a security control. |
| - [obligations](#metadata_governance_obligations )                                   | No      | array            | No         | -          | What obligations follow from this agent's declared capabilities, data or classification, and which controls discharge them (RFC 0016). A record, never a filter: nothing here decides whether an obligation applies, and naming a control does not assert that the obligation currently holds.                                                                                                                                                                    |
| - [reviews](#metadata_governance_reviews )                                           | No      | array            | No         | -          | Obligations that recur, with their cadence and owning team (RFC 0016). Completion records are runtime state and do not belong in the pack; a runtime that records completions SHOULD key them by reviews[].id.                                                                                                                                                                                                                                                    |

#### <a name="metadata_governance_vocabularies"></a>10.5.1. Property `PromptPack Specification > metadata > governance > vocabularies`

|                           |                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                      |
| **Required**              | No                                                                                                            |
| **Additional properties** | [Each additional property must conform to the schema](#metadata_governance_vocabularies_additionalProperties) |

**Description:** Prefix to IRI map for CURIE values used in this block. The dpv, eu-aiact and ai prefixes are well-known defaults and need not be declared.

**Example:**

```json
{
    "acme": "https://acme.example/vocab#"
}
```

| Property                                                      | Pattern | Type   | Deprecated | Definition | Title/Description |
| ------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | string | No         | -          | -                 |

##### <a name="metadata_governance_vocabularies_additionalProperties"></a>10.5.1.1. Property `PromptPack Specification > metadata > governance > vocabularies > additionalProperties`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |
| **Format**   | `uri`    |

#### <a name="metadata_governance_intended_purpose"></a>10.5.2. Property `PromptPack Specification > metadata > governance > intended_purpose`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** What the agent is built to do, stated by its author. Free text.

**Example:**

```json
"Answers cardholder questions about settled transactions and raises disputes on the cardholder's explicit instruction."
```

#### <a name="metadata_governance_foreseeable_misuse"></a>10.5.3. Property `PromptPack Specification > metadata > governance > foreseeable_misuse`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Uses the author considers out of bounds and reasonably foreseeable.

**Example:**

```json
[
    "Credit, pricing or eligibility decisioning",
    "Adjudicating a dispute without a human reviewer"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                           | Description |
| ------------------------------------------------------------------------- | ----------- |
| [foreseeable_misuse items](#metadata_governance_foreseeable_misuse_items) | -           |

##### <a name="metadata_governance_foreseeable_misuse_items"></a>10.5.3.1. PromptPack Specification > metadata > governance > foreseeable_misuse > foreseeable_misuse items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

#### <a name="metadata_governance_autonomy_level"></a>10.5.4. Property `PromptPack Specification > metadata > governance > autonomy_level`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |

**Description:** How far the agent acts without a human in the loop, as designed and tested. 'suggests': produces output, a human performs any action. 'acts_with_approval': acts, but each consequential action is approved first. 'acts_with_oversight': acts on its own, a human monitors and can intervene or reverse. 'acts_autonomously': acts without a human in the loop.

Must be one of:
* "suggests"
* "acts_with_approval"
* "acts_with_oversight"
* "acts_autonomously"

#### <a name="metadata_governance_accountable_owner"></a>10.5.5. Property `PromptPack Specification > metadata > governance > accountable_owner`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** The role, team or function answerable for this agent. Prefer a durable identifier over a named individual.

**Examples:**

```json
"payments-risk"
```

```json
"Head of Customer Operations"
```

#### <a name="metadata_governance_operator_role"></a>10.5.6. Property `PromptPack Specification > metadata > governance > operator_role`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** The declaring organisation's role for this agent, as a vocabulary term or free string.

**Examples:**

```json
"eu-aiact:AIProvider"
```

```json
"eu-aiact:AIDeployer"
```

#### <a name="metadata_governance_risk_classification"></a>10.5.7. Property `PromptPack Specification > metadata > governance > risk_classification`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** The risk classification assigned to this agent, as a vocabulary term or free string. A namespaced term carries both the framework and the value, so no separate framework field is needed; a second classification under another framework belongs in extensions.

**Example:**

```json
"eu-aiact:HighRiskAI"
```

#### <a name="metadata_governance_intended_deployment_contexts"></a>10.5.8. Property `PromptPack Specification > metadata > governance > intended_deployment_contexts`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Sectors or settings the agent is built for, as vocabulary terms or free strings. Distinct from metadata.domain, which is a discovery tag.

**Example:**

```json
[
    "eu-aiact:CriticalInfrastructure"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                               | Description |
| --------------------------------------------------------------------------------------------- | ----------- |
| [intended_deployment_contexts items](#metadata_governance_intended_deployment_contexts_items) | -           |

##### <a name="metadata_governance_intended_deployment_contexts_items"></a>10.5.8.1. PromptPack Specification > metadata > governance > intended_deployment_contexts > intended_deployment_contexts items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

#### <a name="metadata_governance_capabilities"></a>10.5.9. Property `PromptPack Specification > metadata > governance > capabilities`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Capabilities the agent exercises, as vocabulary terms or free strings. Some capabilities carry obligations regardless of sector, so this is not covered by intended_deployment_contexts.

**Examples:**

```json
[
    "eu-aiact:EmotionRecognition"
]
```

```json
[
    "eu-aiact:DeepFake"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                               | Description |
| ------------------------------------------------------------- | ----------- |
| [capabilities items](#metadata_governance_capabilities_items) | -           |

##### <a name="metadata_governance_capabilities_items"></a>10.5.9.1. PromptPack Specification > metadata > governance > capabilities > capabilities items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

#### <a name="metadata_governance_approved_environments"></a>10.5.10. Property `PromptPack Specification > metadata > governance > approved_environments`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Environments this pack has been cleared to run in. Open strings, because environment names are organisation-specific. Absence means undeclared, not cleared everywhere and not cleared nowhere.

**Examples:**

```json
[
    "staging"
]
```

```json
[
    "staging",
    "production"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                 | Description |
| ------------------------------------------------------------------------------- | ----------- |
| [approved_environments items](#metadata_governance_approved_environments_items) | -           |

##### <a name="metadata_governance_approved_environments_items"></a>10.5.10.1. PromptPack Specification > metadata > governance > approved_environments > approved_environments items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

#### <a name="metadata_governance_requires_ai_disclosure"></a>10.5.11. Property `PromptPack Specification > metadata > governance > requires_ai_disclosure`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |

**Description:** Whether the agent must disclose that it is an AI to the people interacting with it. The runtime decides which of its interfaces this applies to.

#### <a name="metadata_governance_extensions"></a>10.5.12. Property `PromptPack Specification > metadata > governance > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque annotations for external tooling. Never interpreted by this specification. Keys SHOULD be namespaced.

**Example:**

```json
{
    "acme.example/control-set": "SOC2-CC7"
}
```

| Property                                                    | Pattern | Type   | Deprecated | Definition | Title/Description |
| ----------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

#### <a name="metadata_governance_independent_of"></a>10.5.13. Property `PromptPack Specification > metadata > governance > independent_of`

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | No          |
| **Additional properties** | Not allowed |

**Description:** Requires that whatever produces this agent's input does not share the listed properties with it (RFC 0016). A deployment requirement the runtime resolves against the composition it is running, not a reference to another agent. 'accountable_owner' expresses organisational independence, which is how a pack states segregation of duties; the other axes are technical independence — a quality control against correlated failure, not a security control.

**Example:**

```json
{
    "axes": [
        "accountable_owner",
        "model",
        "provider",
        "prompts"
    ],
    "enforcement": "strict"
}
```

| Property                                                          | Pattern | Type                      | Deprecated | Definition | Title/Description                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------------------- | ------- | ------------------------- | ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [axes](#metadata_governance_independent_of_axes )               | No      | array of enum (of string) | No         | -          | The axes on which the producer must differ. 'model' and 'provider' compare the effective values after model_overrides; 'tools' requires disjoint tool sets; 'prompts' requires that neither uses the other's prompt keys; 'accountable_owner' compares the two governance declarations. |
| - [enforcement](#metadata_governance_independent_of_enforcement ) | No      | enum (of string)          | No         | -          | 'strict': a runtime that enforces independent_of MUST NOT deploy the pack when the requirement is unsatisfied, including when it cannot determine the producer. 'advisory': surface the violation without refusing.                                                                     |

##### <a name="metadata_governance_independent_of_axes"></a>10.5.13.1. Property `PromptPack Specification > metadata > governance > independent_of > axes`

|              |                             |
| ------------ | --------------------------- |
| **Type**     | `array of enum (of string)` |
| **Required** | Yes                         |

**Description:** The axes on which the producer must differ. 'model' and 'provider' compare the effective values after model_overrides; 'tools' requires disjoint tool sets; 'prompts' requires that neither uses the other's prompt keys; 'accountable_owner' compares the two governance declarations.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | 1                  |
| **Max items**        | N/A                |
| **Items unicity**    | True               |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                              | Description |
| ------------------------------------------------------------ | ----------- |
| [axes items](#metadata_governance_independent_of_axes_items) | -           |

###### <a name="metadata_governance_independent_of_axes_items"></a>10.5.13.1.1. PromptPack Specification > metadata > governance > independent_of > axes > axes items

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |

Must be one of:
* "model"
* "provider"
* "tools"
* "prompts"
* "accountable_owner"

##### <a name="metadata_governance_independent_of_enforcement"></a>10.5.13.2. Property `PromptPack Specification > metadata > governance > independent_of > enforcement`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |
| **Default**  | `"advisory"`       |

**Description:** 'strict': a runtime that enforces independent_of MUST NOT deploy the pack when the requirement is unsatisfied, including when it cannot determine the producer. 'advisory': surface the violation without refusing.

Must be one of:
* "strict"
* "advisory"

#### <a name="metadata_governance_obligations"></a>10.5.14. Property `PromptPack Specification > metadata > governance > obligations`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** What obligations follow from this agent's declared capabilities, data or classification, and which controls discharge them (RFC 0016). A record, never a filter: nothing here decides whether an obligation applies, and naming a control does not assert that the obligation currently holds.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                      | Description                                                                                             |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [Obligation](#metadata_governance_obligations_items) | An obligation triggered by something the agent declares, and the controls that discharge it (RFC 0016). |

##### <a name="metadata_governance_obligations_items"></a>10.5.14.1. PromptPack Specification > metadata > governance > obligations > Obligation

|                           |                    |
| ------------------------- | ------------------ |
| **Type**                  | `object`           |
| **Required**              | No                 |
| **Additional properties** | Not allowed        |
| **Defined in**            | #/$defs/Obligation |

**Description:** An obligation triggered by something the agent declares, and the controls that discharge it (RFC 0016).

| Property                                                           | Pattern | Type   | Deprecated | Definition | Title/Description                                                                                                                                                                  |
| ------------------------------------------------------------------ | ------- | ------ | ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [id](#metadata_governance_obligations_items_id )                 | No      | string | No         | -          | Identifier, unique within the governance object that declares it. Referenced by reviews[].satisfies.                                                                               |
| + [obligation](#metadata_governance_obligations_items_obligation ) | No      | string | No         | -          | The obligation, as a vocabulary term (CURIE or absolute IRI) or a free string.                                                                                                     |
| - [applies_to](#metadata_governance_obligations_items_applies_to ) | No      | object | No         | -          | What triggers the obligation. A record, not a filter — whether it applies is a legal determination.                                                                                |
| + [controls](#metadata_governance_obligations_items_controls )     | No      | array  | No         | -          | Controls that discharge the obligation. Each entry carries exactly one of 'field', 'validator', 'eval' or 'external'.                                                              |
| - [note](#metadata_governance_obligations_items_note )             | No      | string | No         | -          | Free-text context, such as the article or section the obligation comes from.                                                                                                       |
| - [extensions](#metadata_governance_obligations_items_extensions ) | No      | object | No         | -          | Opaque annotations, such as a control-framework identifier. Never interpreted by this specification, and never evidence that the obligation is current. Keys SHOULD be namespaced. |

###### <a name="metadata_governance_obligations_items_id"></a>10.5.14.1.1. Property `PromptPack Specification > metadata > governance > obligations > obligations items > id`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Identifier, unique within the governance object that declares it. Referenced by reviews[].satisfies.

###### <a name="metadata_governance_obligations_items_obligation"></a>10.5.14.1.2. Property `PromptPack Specification > metadata > governance > obligations > obligations items > obligation`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** The obligation, as a vocabulary term (CURIE or absolute IRI) or a free string.

**Examples:**

```json
"eu-aiact:Article50"
```

```json
"legal-eu-gdpr:Article22"
```

###### <a name="metadata_governance_obligations_items_applies_to"></a>10.5.14.1.3. Property `PromptPack Specification > metadata > governance > obligations > obligations items > applies_to`

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | No          |
| **Additional properties** | Not allowed |

**Description:** What triggers the obligation. A record, not a filter — whether it applies is a legal determination.

| Property                                                                                        | Pattern | Type   | Deprecated | Definition | Title/Description |
| ----------------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - [capability](#metadata_governance_obligations_items_applies_to_capability )                   | No      | string | No         | -          | -                 |
| - [data_class](#metadata_governance_obligations_items_applies_to_data_class )                   | No      | string | No         | -          | -                 |
| - [risk_classification](#metadata_governance_obligations_items_applies_to_risk_classification ) | No      | string | No         | -          | -                 |

###### <a name="metadata_governance_obligations_items_applies_to_capability"></a>10.5.14.1.3.1. Property `PromptPack Specification > metadata > governance > obligations > obligations items > applies_to > capability`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="metadata_governance_obligations_items_applies_to_data_class"></a>10.5.14.1.3.2. Property `PromptPack Specification > metadata > governance > obligations > obligations items > applies_to > data_class`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="metadata_governance_obligations_items_applies_to_risk_classification"></a>10.5.14.1.3.3. Property `PromptPack Specification > metadata > governance > obligations > obligations items > applies_to > risk_classification`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="metadata_governance_obligations_items_controls"></a>10.5.14.1.4. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | Yes     |

**Description:** Controls that discharge the obligation. Each entry carries exactly one of 'field', 'validator', 'eval' or 'external'.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | 1                  |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                            | Description                                                            |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| [ObligationControl](#metadata_governance_obligations_items_controls_items) | One control that discharges an obligation (RFC 0016). Exactly one key. |

###### <a name="metadata_governance_obligations_items_controls_items"></a>10.5.14.1.4.1. PromptPack Specification > metadata > governance > obligations > obligations items > controls > ObligationControl

|                           |                           |
| ------------------------- | ------------------------- |
| **Type**                  | `object`                  |
| **Required**              | No                        |
| **Additional properties** | Not allowed               |
| **Defined in**            | #/$defs/ObligationControl |

**Description:** One control that discharges an obligation (RFC 0016). Exactly one key.

| Property                                                                        | Pattern | Type   | Deprecated | Definition | Title/Description                                                                                                                                                                  |
| ------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [field](#metadata_governance_obligations_items_controls_items_field )         | No      | string | No         | -          | Names a governance property that must be declared in the effective governance object.                                                                                              |
| - [validator](#metadata_governance_obligations_items_controls_items_validator ) | No      | string | No         | -          | Names the id of a Validator declared on one of this pack's prompts. Enforces in the response path; validators always enforce (RFC 0015).                                           |
| - [eval](#metadata_governance_obligations_items_controls_items_eval )           | No      | string | No         | -          | Names the id of an eval in the pack's evals or in a prompt's evals. Records that a measurement for this control exists, not its outcome; what acts on the score is runtime policy. |
| - [external](#metadata_governance_obligations_items_controls_items_external )   | No      | string | No         | -          | A control outside the pack, described in prose. Resolves against nothing.                                                                                                          |

###### <a name="metadata_governance_obligations_items_controls_items_field"></a>10.5.14.1.4.1.1. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls > controls items > field`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Names a governance property that must be declared in the effective governance object.

###### <a name="metadata_governance_obligations_items_controls_items_validator"></a>10.5.14.1.4.1.2. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls > controls items > validator`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Names the id of a Validator declared on one of this pack's prompts. Enforces in the response path; validators always enforce (RFC 0015).

###### <a name="metadata_governance_obligations_items_controls_items_eval"></a>10.5.14.1.4.1.3. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls > controls items > eval`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Names the id of an eval in the pack's evals or in a prompt's evals. Records that a measurement for this control exists, not its outcome; what acts on the score is runtime policy.

###### <a name="metadata_governance_obligations_items_controls_items_external"></a>10.5.14.1.4.1.4. Property `PromptPack Specification > metadata > governance > obligations > obligations items > controls > controls items > external`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** A control outside the pack, described in prose. Resolves against nothing.

###### <a name="metadata_governance_obligations_items_note"></a>10.5.14.1.5. Property `PromptPack Specification > metadata > governance > obligations > obligations items > note`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Free-text context, such as the article or section the obligation comes from.

###### <a name="metadata_governance_obligations_items_extensions"></a>10.5.14.1.6. Property `PromptPack Specification > metadata > governance > obligations > obligations items > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque annotations, such as a control-framework identifier. Never interpreted by this specification, and never evidence that the obligation is current. Keys SHOULD be namespaced.

| Property                                                                      | Pattern | Type   | Deprecated | Definition | Title/Description |
| ----------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

#### <a name="metadata_governance_reviews"></a>10.5.15. Property `PromptPack Specification > metadata > governance > reviews`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Obligations that recur, with their cadence and owning team (RFC 0016). Completion records are runtime state and do not belong in the pack; a runtime that records completions SHOULD key them by reviews[].id.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be              | Description                                                                             |
| -------------------------------------------- | --------------------------------------------------------------------------------------- |
| [Review](#metadata_governance_reviews_items) | A recurring obligation: what is reviewed, how often, and which team owns it (RFC 0016). |

##### <a name="metadata_governance_reviews_items"></a>10.5.15.1. PromptPack Specification > metadata > governance > reviews > Review

|                           |                |
| ------------------------- | -------------- |
| **Type**                  | `object`       |
| **Required**              | No             |
| **Additional properties** | Not allowed    |
| **Defined in**            | #/$defs/Review |

**Description:** A recurring obligation: what is reviewed, how often, and which team owns it (RFC 0016).

| Property                                                       | Pattern | Type            | Deprecated | Definition | Title/Description                                                                                                                                                                    |
| -------------------------------------------------------------- | ------- | --------------- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| + [id](#metadata_governance_reviews_items_id )                 | No      | string          | No         | -          | Identifier, unique within the governance object that declares it. Keep it stable across pack versions while the review means the same thing — runtimes key completion records by it. |
| + [type](#metadata_governance_reviews_items_type )             | No      | string          | No         | -          | The kind of review, as a vocabulary term (CURIE or absolute IRI) or a free string.                                                                                                   |
| + [cadence](#metadata_governance_reviews_items_cadence )       | No      | string          | No         | -          | ISO 8601 duration between reviews. Must not be the empty duration 'P'.                                                                                                               |
| + [owner](#metadata_governance_reviews_items_owner )           | No      | string          | No         | -          | The team or role that owns the review. Never a named individual.                                                                                                                     |
| - [satisfies](#metadata_governance_reviews_items_satisfies )   | No      | array of string | No         | -          | Ids of obligations in the effective governance object that this review answers to.                                                                                                   |
| - [eval](#metadata_governance_reviews_items_eval )             | No      | string          | No         | -          | Names the id of an eval in the pack's evals or in a prompt's evals that this review runs or reads.                                                                                   |
| - [extensions](#metadata_governance_reviews_items_extensions ) | No      | object          | No         | -          | Opaque annotations, such as a method reference or evidence location. Never interpreted by this specification. MUST NOT be used to record completions. Keys SHOULD be namespaced.     |

###### <a name="metadata_governance_reviews_items_id"></a>10.5.15.1.1. Property `PromptPack Specification > metadata > governance > reviews > reviews items > id`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Identifier, unique within the governance object that declares it. Keep it stable across pack versions while the review means the same thing — runtimes key completion records by it.

###### <a name="metadata_governance_reviews_items_type"></a>10.5.15.1.2. Property `PromptPack Specification > metadata > governance > reviews > reviews items > type`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** The kind of review, as a vocabulary term (CURIE or absolute IRI) or a free string.

**Examples:**

```json
"pp:BiasTesting"
```

```json
"pp:AccuracyReview"
```

```json
"risk:RiskAssessment"
```

###### <a name="metadata_governance_reviews_items_cadence"></a>10.5.15.1.3. Property `PromptPack Specification > metadata > governance > reviews > reviews items > cadence`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** ISO 8601 duration between reviews. Must not be the empty duration 'P'.

**Examples:**

```json
"P3M"
```

```json
"P1Y"
```

| Restrictions                      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^P(?:(?:\d+Y(?:\d+M)?(?:\d+W)?(?:\d+D)?\|\d+M(?:\d+W)?(?:\d+D)?\|\d+W(?:\d+D)?\|\d+D)(?:T(?:\d+H(?:\d+M)?(?:\d+S)?\|\d+M(?:\d+S)?\|\d+S))?\|T(?:\d+H(?:\d+M)?(?:\d+S)?\|\d+M(?:\d+S)?\|\d+S))$``` [Test](https://regex101.com/?regex=%5EP%28%3F%3A%28%3F%3A%5Cd%2BY%28%3F%3A%5Cd%2BM%29%3F%28%3F%3A%5Cd%2BW%29%3F%28%3F%3A%5Cd%2BD%29%3F%7C%5Cd%2BM%28%3F%3A%5Cd%2BW%29%3F%28%3F%3A%5Cd%2BD%29%3F%7C%5Cd%2BW%28%3F%3A%5Cd%2BD%29%3F%7C%5Cd%2BD%29%28%3F%3AT%28%3F%3A%5Cd%2BH%28%3F%3A%5Cd%2BM%29%3F%28%3F%3A%5Cd%2BS%29%3F%7C%5Cd%2BM%28%3F%3A%5Cd%2BS%29%3F%7C%5Cd%2BS%29%29%3F%7CT%28%3F%3A%5Cd%2BH%28%3F%3A%5Cd%2BM%29%3F%28%3F%3A%5Cd%2BS%29%3F%7C%5Cd%2BM%28%3F%3A%5Cd%2BS%29%3F%7C%5Cd%2BS%29%29%24&testString=%22P3M%22) |

###### <a name="metadata_governance_reviews_items_owner"></a>10.5.15.1.4. Property `PromptPack Specification > metadata > governance > reviews > reviews items > owner`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** The team or role that owns the review. Never a named individual.

###### <a name="metadata_governance_reviews_items_satisfies"></a>10.5.15.1.5. Property `PromptPack Specification > metadata > governance > reviews > reviews items > satisfies`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Ids of obligations in the effective governance object that this review answers to.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                       | Description |
| --------------------------------------------------------------------- | ----------- |
| [satisfies items](#metadata_governance_reviews_items_satisfies_items) | -           |

###### <a name="metadata_governance_reviews_items_satisfies_items"></a>10.5.15.1.5.1. PromptPack Specification > metadata > governance > reviews > reviews items > satisfies > satisfies items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="metadata_governance_reviews_items_eval"></a>10.5.15.1.6. Property `PromptPack Specification > metadata > governance > reviews > reviews items > eval`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Names the id of an eval in the pack's evals or in a prompt's evals that this review runs or reads.

###### <a name="metadata_governance_reviews_items_extensions"></a>10.5.15.1.7. Property `PromptPack Specification > metadata > governance > reviews > reviews items > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque annotations, such as a method reference or evidence location. Never interpreted by this specification. MUST NOT be used to record completions. Keys SHOULD be namespaced.

| Property                                                                  | Pattern | Type   | Deprecated | Definition | Title/Description |
| ------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

## <a name="compilation"></a>11. Property `PromptPack Specification > compilation`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Information about when and how this pack was compiled. Generated automatically by the packc compiler.

| Property                                       | Pattern | Type   | Deprecated | Definition | Title/Description                                      |
| ---------------------------------------------- | ------- | ------ | ---------- | ---------- | ------------------------------------------------------ |
| + [compiled_with](#compilation_compiled_with ) | No      | string | No         | -          | Version of the packc compiler used to create this pack |
| + [created_at](#compilation_created_at )       | No      | string | No         | -          | ISO 8601 timestamp when the pack was compiled          |
| + [schema](#compilation_schema )               | No      | string | No         | -          | Pack format schema version used                        |
| - [source](#compilation_source )               | No      | string | No         | -          | Optional source configuration file path                |

### <a name="compilation_compiled_with"></a>11.1. Property `PromptPack Specification > compilation > compiled_with`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Version of the packc compiler used to create this pack

**Examples:**

```json
"packc-v0.1.0"
```

```json
"packc-v1.2.3"
```

### <a name="compilation_created_at"></a>11.2. Property `PromptPack Specification > compilation > created_at`

|              |             |
| ------------ | ----------- |
| **Type**     | `string`    |
| **Required** | Yes         |
| **Format**   | `date-time` |

**Description:** ISO 8601 timestamp when the pack was compiled

**Example:**

```json
"2025-10-31T12:00:00Z"
```

### <a name="compilation_schema"></a>11.3. Property `PromptPack Specification > compilation > schema`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Pack format schema version used

**Examples:**

```json
"v1"
```

```json
"v2"
```

### <a name="compilation_source"></a>11.4. Property `PromptPack Specification > compilation > source`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Optional source configuration file path

**Examples:**

```json
"arena.yaml"
```

```json
"config/prompts.yaml"
```

## <a name="evals"></a>12. Property `PromptPack Specification > evals`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Pack-level eval definitions that apply across all prompts. Useful for cross-cutting quality concerns like brand consistency or safety checks. Prompt-level evals with the same id override pack-level evals.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be | Description                                                                                                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Eval](#evals_items)            | An eval definition that declares how to assess LLM output quality. Evals run asynchronously and produce scores or metrics, unlike validators which run inline and block. |

### <a name="evals_items"></a>12.1. PromptPack Specification > evals > Eval

|                           |                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                              |
| **Required**              | No                                                                                    |
| **Additional properties** | Not allowed                                                                           |
| **Same definition as**    | [prompts_additionalProperties_evals_items](#prompts_additionalProperties_evals_items) |

**Description:** An eval definition that declares how to assess LLM output quality. Evals run asynchronously and produce scores or metrics, unlike validators which run inline and block.

## <a name="workflow"></a>13. Property `PromptPack Specification > workflow`

|                           |                        |
| ------------------------- | ---------------------- |
| **Type**                  | `object`               |
| **Required**              | No                     |
| **Additional properties** | Not allowed            |
| **Defined in**            | #/$defs/WorkflowConfig |

**Description:** Workflow configuration defining a state machine over the pack's prompts. Each state references a prompt key and declares event-driven transitions.

| Property                        | Pattern | Type    | Deprecated | Definition | Title/Description                                                                                                                                               |
| ------------------------------- | ------- | ------- | ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [version](#workflow_version ) | No      | integer | No         | -          | Workflow schema version. Use 1 for the current stable format.                                                                                                   |
| + [entry](#workflow_entry )     | No      | string  | No         | -          | Name of the initial state. Must match a key in the states object.                                                                                               |
| + [states](#workflow_states )   | No      | object  | No         | -          | Map of state name to state definition. Each state references a prompt and declares transitions.                                                                 |
| - [engine](#workflow_engine )   | No      | object  | No         | -          | Optional runtime engine configuration for workflow execution: runtime-specific hints (timeout, concurrency, etc.). The 'budget' field is deprecated (RFC 0020). |

### <a name="workflow_version"></a>13.1. Property `PromptPack Specification > workflow > version`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | Yes       |

**Description:** Workflow schema version. Use 1 for the current stable format.

**Example:**

```json
1
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

### <a name="workflow_entry"></a>13.2. Property `PromptPack Specification > workflow > entry`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Name of the initial state. Must match a key in the states object.

**Examples:**

```json
"greeting"
```

```json
"triage"
```

### <a name="workflow_states"></a>13.3. Property `PromptPack Specification > workflow > states`

|                           |                                                                                              |
| ------------------------- | -------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                     |
| **Required**              | Yes                                                                                          |
| **Additional properties** | [Each additional property must conform to the schema](#workflow_states_additionalProperties) |

**Description:** Map of state name to state definition. Each state references a prompt and declares transitions.

| Property                                     | Pattern | Type   | Deprecated | Definition               | Title/Description                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------- | ------- | ------ | ---------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - - additionalProperties | No      | object | No         | In #/$defs/WorkflowState | A single state in the workflow state machine. The orchestration mode determines how the state's work is driven: 'internal'/'external'/'hybrid' reference a prompt task and declare event-driven transitions; 'composition' (RFC 0010) runs a declarative step graph in place of a prompt. May be marked as terminal to indicate workflow completion, or guarded with max_visits to bound loop iterations. |

#### <a name="workflow_states_additionalProperties"></a>13.3.1. Property `PromptPack Specification > workflow > states > WorkflowState`

|                           |                       |
| ------------------------- | --------------------- |
| **Type**                  | `object`              |
| **Required**              | No                    |
| **Additional properties** | Not allowed           |
| **Defined in**            | #/$defs/WorkflowState |

**Description:** A single state in the workflow state machine. The orchestration mode determines how the state's work is driven: 'internal'/'external'/'hybrid' reference a prompt task and declare event-driven transitions; 'composition' (RFC 0010) runs a declarative step graph in place of a prompt. May be marked as terminal to indicate workflow completion, or guarded with max_visits to bound loop iterations.

| Property                                                                | Pattern | Type             | Deprecated | Definition | Title/Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------------- | ------- | ---------------- | ---------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [prompt_task](#workflow_states_additionalProperties_prompt_task )     | No      | string           | No         | -          | Reference to a prompt key defined in the pack's prompts object. Required for orchestration modes 'internal', 'external', 'hybrid' (or when orchestration is omitted, default 'internal'); not used in 'composition' mode.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| - [description](#workflow_states_additionalProperties_description )     | No      | string           | No         | -          | Human-readable description of this state's purpose.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| - [on_event](#workflow_states_additionalProperties_on_event )           | No      | object           | No         | -          | Map of event name to target state name. When the named event fires, the workflow transitions to the target state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| - [persistence](#workflow_states_additionalProperties_persistence )     | No      | string           | No         | -          | Whether conversation context is kept (persistent) or reset (transient) on entry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| - [orchestration](#workflow_states_additionalProperties_orchestration ) | No      | enum (of string) | No         | -          | How the state is orchestrated. 'internal' = agent controls transitions (default). 'external' = system controls transitions. 'hybrid' = both. 'composition' = the referenced composition fully handles the state's orchestration (work + transitions): the composition runs end-to-end, and on completion its output may map to on_event transitions or terminate the state. The composition mode is exclusive; it is not mixed with internal/external/hybrid on the same state.                                                                                                                                                                                                                                                                                               |
| - [control](#workflow_states_additionalProperties_control )             | No      | enum (of string) | No         | -          | Who holds the next turn after entering this state (RFC 0014). 'user' yields the conversation to the user (the default). Before v1.7.0 the specification did not say who holds the turn after a transition, and implementations differed; one that previously ran the destination state should treat adopting this default as a behavioral change for packs that do not declare 'control'. 'agent' runs another agent round in this state without yielding, for transient routing or processing states. Orthogonal to 'orchestration', which declares who initiates a transition rather than who holds the turn after one; inert on states reached via 'external' orchestration. Bounded by terminal states, max_visits and the workflow budget — it introduces no new limits. |
| - [composition](#workflow_states_additionalProperties_composition )     | No      | string           | No         | -          | Reference to a composition key defined in the pack's compositions object (RFC 0010). Required when orchestration is 'composition'; absent otherwise.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| - [skills](#workflow_states_additionalProperties_skills )               | No      | string           | No         | -          | Skill filter for this workflow state. A path to a skill directory/file that scopes which skills are available in this state, or the literal 'none' to disable skills.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| - [terminal](#workflow_states_additionalProperties_terminal )           | No      | boolean          | No         | -          | If true, this state is a terminal state. The workflow completes after this state's prompt executes. Terminal states should not declare on_event transitions.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| - [max_visits](#workflow_states_additionalProperties_max_visits )       | No      | integer          | No         | -          | Maximum number of times this state can be entered during a single workflow execution. When the limit is reached, the workflow transitions to the state named in on_max_visits. If on_max_visits is not set, the workflow terminates.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| - [on_max_visits](#workflow_states_additionalProperties_on_max_visits ) | No      | string           | No         | -          | Target state to transition to when max_visits is reached. Must reference a key in the states object. If omitted and max_visits is reached, the workflow terminates with a budget-exhausted status.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| - [artifacts](#workflow_states_additionalProperties_artifacts )         | No      | object           | No         | -          | Named artifact slots for lightweight, structured metadata that flows across state visits. Artifacts should be pointers (commit SHAs, URIs), compact representations (schemas, summaries, diffs), or small structured results — not bulk data. Artifact values are available to the prompt as template variables under the 'artifacts' namespace (e.g., `{{artifacts.commit_sha}}`).                                                                                                                                                                                                                                                                                                                                                                                             |
| - [extensions](#workflow_states_additionalProperties_extensions )       | No      | object           | No         | -          | Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

##### <a name="autogenerated_heading_2"></a>13.3.1.1. If (orchestration = "composition")

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

###### <a name="autogenerated_heading_3"></a>13.3.1.1.1. The following properties are required
* composition

##### <a name="autogenerated_heading_4"></a>13.3.1.2. Else (i.e.  orchestration != "composition")

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

###### <a name="autogenerated_heading_5"></a>13.3.1.2.1. The following properties are required
* prompt_task

##### <a name="workflow_states_additionalProperties_prompt_task"></a>13.3.1.3. Property `PromptPack Specification > workflow > states > additionalProperties > prompt_task`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Reference to a prompt key defined in the pack's prompts object. Required for orchestration modes 'internal', 'external', 'hybrid' (or when orchestration is omitted, default 'internal'); not used in 'composition' mode.

**Examples:**

```json
"support"
```

```json
"sales"
```

```json
"triage"
```

##### <a name="workflow_states_additionalProperties_description"></a>13.3.1.4. Property `PromptPack Specification > workflow > states > additionalProperties > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Human-readable description of this state's purpose.

##### <a name="workflow_states_additionalProperties_on_event"></a>13.3.1.5. Property `PromptPack Specification > workflow > states > additionalProperties > on_event`

|                           |                                                                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                                   |
| **Required**              | No                                                                                                                         |
| **Additional properties** | [Each additional property must conform to the schema](#workflow_states_additionalProperties_on_event_additionalProperties) |

**Description:** Map of event name to target state name. When the named event fires, the workflow transitions to the target state.

**Example:**

```json
{
    "escalate": "human_handoff",
    "resolved": "closing"
}
```

| Property                                                                   | Pattern | Type   | Deprecated | Definition | Title/Description |
| -------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | string | No         | -          | -                 |

###### <a name="workflow_states_additionalProperties_on_event_additionalProperties"></a>13.3.1.5.1. Property `PromptPack Specification > workflow > states > additionalProperties > on_event > additionalProperties`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

##### <a name="workflow_states_additionalProperties_persistence"></a>13.3.1.6. Property `PromptPack Specification > workflow > states > additionalProperties > persistence`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Whether conversation context is kept (persistent) or reset (transient) on entry.

**Examples:**

```json
"transient"
```

```json
"persistent"
```

##### <a name="workflow_states_additionalProperties_orchestration"></a>13.3.1.7. Property `PromptPack Specification > workflow > states > additionalProperties > orchestration`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |
| **Default**  | `"internal"`       |

**Description:** How the state is orchestrated. 'internal' = agent controls transitions (default). 'external' = system controls transitions. 'hybrid' = both. 'composition' = the referenced composition fully handles the state's orchestration (work + transitions): the composition runs end-to-end, and on completion its output may map to on_event transitions or terminate the state. The composition mode is exclusive; it is not mixed with internal/external/hybrid on the same state.

Must be one of:
* "internal"
* "external"
* "hybrid"
* "composition"

##### <a name="workflow_states_additionalProperties_control"></a>13.3.1.8. Property `PromptPack Specification > workflow > states > additionalProperties > control`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |
| **Default**  | `"user"`           |

**Description:** Who holds the next turn after entering this state (RFC 0014). 'user' yields the conversation to the user (the default). Before v1.7.0 the specification did not say who holds the turn after a transition, and implementations differed; one that previously ran the destination state should treat adopting this default as a behavioral change for packs that do not declare 'control'. 'agent' runs another agent round in this state without yielding, for transient routing or processing states. Orthogonal to 'orchestration', which declares who initiates a transition rather than who holds the turn after one; inert on states reached via 'external' orchestration. Bounded by terminal states, max_visits and the workflow budget — it introduces no new limits.

**Example:**

```json
"agent"
```

Must be one of:
* "user"
* "agent"

##### <a name="workflow_states_additionalProperties_composition"></a>13.3.1.9. Property `PromptPack Specification > workflow > states > additionalProperties > composition`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Reference to a composition key defined in the pack's compositions object (RFC 0010). Required when orchestration is 'composition'; absent otherwise.

**Examples:**

```json
"analyze_document"
```

```json
"classify_document"
```

##### <a name="workflow_states_additionalProperties_skills"></a>13.3.1.10. Property `PromptPack Specification > workflow > states > additionalProperties > skills`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Skill filter for this workflow state. A path to a skill directory/file that scopes which skills are available in this state, or the literal 'none' to disable skills.

**Examples:**

```json
"./skills/billing"
```

```json
"none"
```

##### <a name="workflow_states_additionalProperties_terminal"></a>13.3.1.11. Property `PromptPack Specification > workflow > states > additionalProperties > terminal`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** If true, this state is a terminal state. The workflow completes after this state's prompt executes. Terminal states should not declare on_event transitions.

**Example:**

```json
true
```

##### <a name="workflow_states_additionalProperties_max_visits"></a>13.3.1.12. Property `PromptPack Specification > workflow > states > additionalProperties > max_visits`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum number of times this state can be entered during a single workflow execution. When the limit is reached, the workflow transitions to the state named in on_max_visits. If on_max_visits is not set, the workflow terminates.

**Examples:**

```json
5
```

```json
10
```

```json
20
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

##### <a name="workflow_states_additionalProperties_on_max_visits"></a>13.3.1.13. Property `PromptPack Specification > workflow > states > additionalProperties > on_max_visits`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Target state to transition to when max_visits is reached. Must reference a key in the states object. If omitted and max_visits is reached, the workflow terminates with a budget-exhausted status.

**Examples:**

```json
"review"
```

```json
"summarize"
```

```json
"error_handler"
```

##### <a name="workflow_states_additionalProperties_artifacts"></a>13.3.1.14. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts`

|                           |                                                                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                                    |
| **Required**              | No                                                                                                                          |
| **Additional properties** | [Each additional property must conform to the schema](#workflow_states_additionalProperties_artifacts_additionalProperties) |

**Description:** Named artifact slots for lightweight, structured metadata that flows across state visits. Artifacts should be pointers (commit SHAs, URIs), compact representations (schemas, summaries, diffs), or small structured results — not bulk data. Artifact values are available to the prompt as template variables under the 'artifacts' namespace (e.g., `{{artifacts.commit_sha}}`).

**Example:**

```json
{
    "commit_sha": {
        "type": "text/plain",
        "description": "Git commit of the latest generated code"
    },
    "test_report": {
        "type": "application/json",
        "description": "Structured test runner summary"
    }
}
```

| Property                                                                    | Pattern | Type   | Deprecated | Definition             | Title/Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - - additionalProperties | No      | object | No         | In #/$defs/ArtifactDef | Declares a named artifact slot for carrying lightweight, structured metadata across workflow state visits. Artifacts are typically pointers (commit SHAs, file paths, URIs), compact representations (schemas, summaries, diffs), or small structured results — not bulk data. Values are captured at each state transition, forming an observable trace that enables time-travel debugging and workflow audit. They persist across loop iterations and are accessible to prompts as template variables. |

###### <a name="workflow_states_additionalProperties_artifacts_additionalProperties"></a>13.3.1.14.1. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts > ArtifactDef`

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Not allowed         |
| **Defined in**            | #/$defs/ArtifactDef |

**Description:** Declares a named artifact slot for carrying lightweight, structured metadata across workflow state visits. Artifacts are typically pointers (commit SHAs, file paths, URIs), compact representations (schemas, summaries, diffs), or small structured results — not bulk data. Values are captured at each state transition, forming an observable trace that enables time-travel debugging and workflow audit. They persist across loop iterations and are accessible to prompts as template variables.

| Property                                                                                           | Pattern | Type             | Deprecated | Definition | Title/Description                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------- | ------- | ---------------- | ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [type](#workflow_states_additionalProperties_artifacts_additionalProperties_type )               | No      | string           | No         | -          | MIME type indicating the artifact's content type. Used by runtimes to determine serialization and presentation.                                                                    |
| - [description](#workflow_states_additionalProperties_artifacts_additionalProperties_description ) | No      | string           | No         | -          | Human-readable description of what this artifact contains and how it's used.                                                                                                       |
| - [mode](#workflow_states_additionalProperties_artifacts_additionalProperties_mode )               | No      | enum (of string) | No         | -          | How the artifact is updated across visits. 'replace' overwrites the previous value on each visit. 'append' accumulates content across visits (e.g., a log). Defaults to 'replace'. |

###### <a name="workflow_states_additionalProperties_artifacts_additionalProperties_type"></a>13.3.1.14.1.1. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts > additionalProperties > type`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** MIME type indicating the artifact's content type. Used by runtimes to determine serialization and presentation.

**Examples:**

```json
"text/plain"
```

```json
"application/json"
```

```json
"text/markdown"
```

```json
"text/x-python"
```

###### <a name="workflow_states_additionalProperties_artifacts_additionalProperties_description"></a>13.3.1.14.1.2. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts > additionalProperties > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Human-readable description of what this artifact contains and how it's used.

###### <a name="workflow_states_additionalProperties_artifacts_additionalProperties_mode"></a>13.3.1.14.1.3. Property `PromptPack Specification > workflow > states > additionalProperties > artifacts > additionalProperties > mode`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |
| **Default**  | `"replace"`        |

**Description:** How the artifact is updated across visits. 'replace' overwrites the previous value on each visit. 'append' accumulates content across visits (e.g., a log). Defaults to 'replace'.

**Examples:**

```json
"replace"
```

```json
"append"
```

Must be one of:
* "replace"
* "append"

##### <a name="workflow_states_additionalProperties_extensions"></a>13.3.1.15. Property `PromptPack Specification > workflow > states > additionalProperties > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced.

| Property                                                                     | Pattern | Type   | Deprecated | Definition | Title/Description |
| ---------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

### <a name="workflow_engine"></a>13.4. Property `PromptPack Specification > workflow > engine`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Optional runtime engine configuration for workflow execution: runtime-specific hints (timeout, concurrency, etc.). The 'budget' field is deprecated (RFC 0020).

| Property                                     | Pattern | Type   | Deprecated | Definition                | Title/Description                                                                                                                                                                                                                                               |
| -------------------------------------------- | ------- | ------ | ---------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [budget](#workflow_engine_budget )         | No      | object | No         | In #/$defs/WorkflowBudget | DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to. |
| - - additionalProperties | No      | object | No         | -                         | -                                                                                                                                                                                                                                                               |

#### <a name="workflow_engine_budget"></a>13.4.1. Property `PromptPack Specification > workflow > engine > budget`

|                           |                        |
| ------------------------- | ---------------------- |
| **Type**                  | `object`               |
| **Required**              | No                     |
| **Additional properties** | Not allowed            |
| **Defined in**            | #/$defs/WorkflowBudget |

**Description:** DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to.

| Property                                                          | Pattern | Type    | Deprecated | Definition | Title/Description                                                                                                              |
| ----------------------------------------------------------------- | ------- | ------- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------ |
| - [max_total_visits](#workflow_engine_budget_max_total_visits )   | No      | integer | No         | -          | Maximum total state visits across all states in the workflow. This is a global safety net independent of per-state max_visits. |
| - [max_tool_calls](#workflow_engine_budget_max_tool_calls )       | No      | integer | No         | -          | Maximum total tool calls across all states in the workflow.                                                                    |
| - [max_wall_time_sec](#workflow_engine_budget_max_wall_time_sec ) | No      | integer | No         | -          | Maximum wall-clock time in seconds for the entire workflow execution.                                                          |

##### <a name="workflow_engine_budget_max_total_visits"></a>13.4.1.1. Property `PromptPack Specification > workflow > engine > budget > max_total_visits`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum total state visits across all states in the workflow. This is a global safety net independent of per-state max_visits.

**Examples:**

```json
50
```

```json
100
```

```json
200
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

##### <a name="workflow_engine_budget_max_tool_calls"></a>13.4.1.2. Property `PromptPack Specification > workflow > engine > budget > max_tool_calls`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum total tool calls across all states in the workflow.

**Examples:**

```json
100
```

```json
500
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

##### <a name="workflow_engine_budget_max_wall_time_sec"></a>13.4.1.3. Property `PromptPack Specification > workflow > engine > budget > max_wall_time_sec`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Maximum wall-clock time in seconds for the entire workflow execution.

**Examples:**

```json
300
```

```json
600
```

```json
3600
```

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

## <a name="agents"></a>14. Property `PromptPack Specification > agents`

|                           |                      |
| ------------------------- | -------------------- |
| **Type**                  | `object`             |
| **Required**              | No                   |
| **Additional properties** | Not allowed          |
| **Defined in**            | #/$defs/AgentsConfig |

**Description:** Agent configuration mapping prompts to A2A-compatible agent definitions. Enables multi-agent orchestration via the Agent-to-Agent protocol.

| Property                      | Pattern | Type   | Deprecated | Definition | Title/Description                                                                                         |
| ----------------------------- | ------- | ------ | ---------- | ---------- | --------------------------------------------------------------------------------------------------------- |
| + [entry](#agents_entry )     | No      | string | No         | -          | Prompt key of the entry agent — the default agent that receives incoming requests.                        |
| + [members](#agents_members ) | No      | object | No         | -          | Map of prompt key to agent definition. Each key must match a prompt defined in the pack's prompts object. |

### <a name="agents_entry"></a>14.1. Property `PromptPack Specification > agents > entry`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Prompt key of the entry agent — the default agent that receives incoming requests.

**Examples:**

```json
"triage"
```

```json
"router"
```

```json
"main"
```

### <a name="agents_members"></a>14.2. Property `PromptPack Specification > agents > members`

|                           |                                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                    |
| **Required**              | Yes                                                                                         |
| **Additional properties** | [Each additional property must conform to the schema](#agents_members_additionalProperties) |

**Description:** Map of prompt key to agent definition. Each key must match a prompt defined in the pack's prompts object.

| Property                                    | Pattern | Type   | Deprecated | Definition          | Title/Description                                                                                                                            |
| ------------------------------------------- | ------- | ------ | ---------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| - - additionalProperties | No      | object | No         | In #/$defs/AgentDef | Agent definition for a single prompt, providing A2A Agent Card metadata. Overrides or extends the prompt's own metadata for agent discovery. |

#### <a name="agents_members_additionalProperties"></a>14.2.1. Property `PromptPack Specification > agents > members > AgentDef`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Not allowed      |
| **Defined in**            | #/$defs/AgentDef |

**Description:** Agent definition for a single prompt, providing A2A Agent Card metadata. Overrides or extends the prompt's own metadata for agent discovery.

| Property                                                             | Pattern | Type            | Deprecated | Definition                                  | Title/Description                                                                                                                                                                                                                                                                                              |
| -------------------------------------------------------------------- | ------- | --------------- | ---------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [description](#agents_members_additionalProperties_description )   | No      | string          | No         | -                                           | Agent description published in the A2A Agent Card. Overrides the prompt's description if set.                                                                                                                                                                                                                  |
| - [tags](#agents_members_additionalProperties_tags )                 | No      | array of string | No         | -                                           | Discovery tags for the agent, used by A2A registries and routers.                                                                                                                                                                                                                                              |
| - [input_modes](#agents_members_additionalProperties_input_modes )   | No      | array of string | No         | -                                           | MIME types the agent accepts as input. Defaults to ["text/plain"] if omitted.                                                                                                                                                                                                                                  |
| - [output_modes](#agents_members_additionalProperties_output_modes ) | No      | array of string | No         | -                                           | MIME types the agent can produce as output. Defaults to ["text/plain"] if omitted.                                                                                                                                                                                                                             |
| - [state](#agents_members_additionalProperties_state )               | No      | string          | No         | -                                           | Reference to a state key in the pack's workflow.states. When set, invoking this agent runs the pack workflow starting at the named state (following its transitions and loops) instead of executing the member-key prompt once. Requires a top-level workflow. If omitted, the agent is a single-prompt agent. |
| - [governance](#agents_members_additionalProperties_governance )     | No      | object          | No         | Same as [governance](#metadata_governance ) | Governance facts for this agent, overriding metadata.governance by per-field replacement: a field present here replaces the pack value for that field, a field absent inherits. Arrays and extensions replace whole (RFC 0013).                                                                                |
| - [extensions](#agents_members_additionalProperties_extensions )     | No      | object          | No         | -                                           | Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced.                                                                                                                  |

##### <a name="agents_members_additionalProperties_description"></a>14.2.1.1. Property `PromptPack Specification > agents > members > additionalProperties > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Agent description published in the A2A Agent Card. Overrides the prompt's description if set.

##### <a name="agents_members_additionalProperties_tags"></a>14.2.1.2. Property `PromptPack Specification > agents > members > additionalProperties > tags`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Discovery tags for the agent, used by A2A registries and routers.

**Examples:**

```json
[
    "support",
    "billing"
]
```

```json
[
    "sales",
    "enterprise"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                               | Description |
| ------------------------------------------------------------- | ----------- |
| [tags items](#agents_members_additionalProperties_tags_items) | -           |

###### <a name="agents_members_additionalProperties_tags_items"></a>14.2.1.2.1. PromptPack Specification > agents > members > additionalProperties > tags > tags items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

##### <a name="agents_members_additionalProperties_input_modes"></a>14.2.1.3. Property `PromptPack Specification > agents > members > additionalProperties > input_modes`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |
| **Default**  | `["text/plain"]`  |

**Description:** MIME types the agent accepts as input. Defaults to ["text/plain"] if omitted.

**Examples:**

```json
[
    "text/plain"
]
```

```json
[
    "text/plain",
    "image/png"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                             | Description |
| --------------------------------------------------------------------------- | ----------- |
| [input_modes items](#agents_members_additionalProperties_input_modes_items) | -           |

###### <a name="agents_members_additionalProperties_input_modes_items"></a>14.2.1.3.1. PromptPack Specification > agents > members > additionalProperties > input_modes > input_modes items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

##### <a name="agents_members_additionalProperties_output_modes"></a>14.2.1.4. Property `PromptPack Specification > agents > members > additionalProperties > output_modes`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |
| **Default**  | `["text/plain"]`  |

**Description:** MIME types the agent can produce as output. Defaults to ["text/plain"] if omitted.

**Examples:**

```json
[
    "text/plain"
]
```

```json
[
    "text/plain",
    "application/json"
]
```

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                               | Description |
| ----------------------------------------------------------------------------- | ----------- |
| [output_modes items](#agents_members_additionalProperties_output_modes_items) | -           |

###### <a name="agents_members_additionalProperties_output_modes_items"></a>14.2.1.4.1. PromptPack Specification > agents > members > additionalProperties > output_modes > output_modes items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

##### <a name="agents_members_additionalProperties_state"></a>14.2.1.5. Property `PromptPack Specification > agents > members > additionalProperties > state`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Reference to a state key in the pack's workflow.states. When set, invoking this agent runs the pack workflow starting at the named state (following its transitions and loops) instead of executing the member-key prompt once. Requires a top-level workflow. If omitted, the agent is a single-prompt agent.

**Examples:**

```json
"triage"
```

```json
"diagnose"
```

##### <a name="agents_members_additionalProperties_governance"></a>14.2.1.6. Property `PromptPack Specification > agents > members > additionalProperties > governance`

|                           |                                    |
| ------------------------- | ---------------------------------- |
| **Type**                  | `object`                           |
| **Required**              | No                                 |
| **Additional properties** | Not allowed                        |
| **Same definition as**    | [governance](#metadata_governance) |

**Description:** Governance facts for this agent, overriding metadata.governance by per-field replacement: a field present here replaces the pack value for that field, a field absent inherits. Arrays and extensions replace whole (RFC 0013).

##### <a name="agents_members_additionalProperties_extensions"></a>14.2.1.7. Property `PromptPack Specification > agents > members > additionalProperties > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced.

| Property                                                                    | Pattern | Type   | Deprecated | Definition | Title/Description |
| --------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

## <a name="skills"></a>15. Property `PromptPack Specification > skills`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Skill sources for progressive-disclosure knowledge loading. Each entry is either a string (path or package reference), a SkillPathSource object, or an InlineSkill object.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be | Description                                                                                                                                                 |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [SkillSource](#skills_items)    | A skill source for progressive-disclosure knowledge loading. Can be a simple string path, a path object with preload config, or an inline skill definition. |

### <a name="skills_items"></a>15.1. PromptPack Specification > skills > SkillSource

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `combining`         |
| **Required**              | No                  |
| **Additional properties** | Any type allowed    |
| **Defined in**            | #/$defs/SkillSource |

**Description:** A skill source for progressive-disclosure knowledge loading. Can be a simple string path, a path object with preload config, or an inline skill definition.

| One of(Option)                            |
| ----------------------------------------- |
| [item 0](#skills_items_oneOf_i0)          |
| [SkillPathSource](#skills_items_oneOf_i1) |
| [InlineSkill](#skills_items_oneOf_i2)     |

#### <a name="skills_items_oneOf_i0"></a>15.1.1. Property `PromptPack Specification > skills > skills items > oneOf > item 0`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Path to a skill directory/file or a package reference (e.g., './skills', '@acme/billing-skills').

#### <a name="skills_items_oneOf_i1"></a>15.1.2. Property `PromptPack Specification > skills > skills items > oneOf > SkillPathSource`

|                           |                         |
| ------------------------- | ----------------------- |
| **Type**                  | `object`                |
| **Required**              | No                      |
| **Additional properties** | Not allowed             |
| **Defined in**            | #/$defs/SkillPathSource |

**Description:** A skill source with a path and optional preload configuration.

| Property                                     | Pattern | Type    | Deprecated | Definition | Title/Description                                                                     |
| -------------------------------------------- | ------- | ------- | ---------- | ---------- | ------------------------------------------------------------------------------------- |
| + [path](#skills_items_oneOf_i1_path )       | No      | string  | No         | -          | Path to a skill directory, file, or package reference.                                |
| - [preload](#skills_items_oneOf_i1_preload ) | No      | boolean | No         | -          | If true, load this skill source eagerly at pack initialization rather than on demand. |

##### <a name="skills_items_oneOf_i1_path"></a>15.1.2.1. Property `PromptPack Specification > skills > skills items > oneOf > item 1 > path`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Path to a skill directory, file, or package reference.

**Examples:**

```json
"./skills/billing"
```

```json
"@acme/billing-skills"
```

##### <a name="skills_items_oneOf_i1_preload"></a>15.1.2.2. Property `PromptPack Specification > skills > skills items > oneOf > item 1 > preload`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** If true, load this skill source eagerly at pack initialization rather than on demand.

**Examples:**

```json
true
```

```json
false
```

#### <a name="skills_items_oneOf_i2"></a>15.1.3. Property `PromptPack Specification > skills > skills items > oneOf > InlineSkill`

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Not allowed         |
| **Defined in**            | #/$defs/InlineSkill |

**Description:** A skill defined inline within the pack. Useful for small, pack-specific skills that don't warrant a separate file.

| Property                                               | Pattern | Type   | Deprecated | Definition | Title/Description                                                                                           |
| ------------------------------------------------------ | ------- | ------ | ---------- | ---------- | ----------------------------------------------------------------------------------------------------------- |
| + [name](#skills_items_oneOf_i2_name )                 | No      | string | No         | -          | Human-readable name for this skill.                                                                         |
| + [description](#skills_items_oneOf_i2_description )   | No      | string | No         | -          | Brief description of what this skill provides.                                                              |
| + [instructions](#skills_items_oneOf_i2_instructions ) | No      | string | No         | -          | The skill's instructions or knowledge content. Loaded into the agent's context when the skill is activated. |

##### <a name="skills_items_oneOf_i2_name"></a>15.1.3.1. Property `PromptPack Specification > skills > skills items > oneOf > item 2 > name`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Human-readable name for this skill.

**Examples:**

```json
"escalation-protocol"
```

```json
"refund-policy"
```

| Restrictions   |   |
| -------------- | - |
| **Min length** | 1 |

##### <a name="skills_items_oneOf_i2_description"></a>15.1.3.2. Property `PromptPack Specification > skills > skills items > oneOf > item 2 > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Brief description of what this skill provides.

**Example:**

```json
"Steps for escalating unresolved customer issues"
```

| Restrictions   |   |
| -------------- | - |
| **Min length** | 1 |

##### <a name="skills_items_oneOf_i2_instructions"></a>15.1.3.3. Property `PromptPack Specification > skills > skills items > oneOf > item 2 > instructions`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** The skill's instructions or knowledge content. Loaded into the agent's context when the skill is activated.

**Example:**

```json
"When a customer issue cannot be resolved within 3 exchanges:\n1. Acknowledge the complexity\n2. Collect case details\n3. Create an escalation ticket"
```

| Restrictions   |   |
| -------------- | - |
| **Min length** | 1 |

## <a name="compositions"></a>16. Property `PromptPack Specification > compositions`

|                           |                                                                                           |
| ------------------------- | ----------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                  |
| **Required**              | No                                                                                        |
| **Additional properties** | [Each additional property must conform to the schema](#compositions_additionalProperties) |

**Description:** Map of composition name to composition definition (RFC 0010). Each composition declares a named step graph that a runtime may invoke as a structured-input/structured-output unit. Compositions are reached only through workflow states whose orchestration is 'composition'. Optional; packs without it are unaffected.

| Property                                  | Pattern | Type   | Deprecated | Definition             | Title/Description                                                                                                                                                                 |
| ----------------------------------------- | ------- | ------ | ---------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - - additionalProperties | No      | object | No         | In #/$defs/Composition | A named step graph defining a procedural composition over the pack's prompts, tools, and evals (RFC 0010). Reached through a workflow state whose orchestration is 'composition'. |

### <a name="compositions_additionalProperties"></a>16.1. Property `PromptPack Specification > compositions > Composition`

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Not allowed         |
| **Defined in**            | #/$defs/Composition |

**Description:** A named step graph defining a procedural composition over the pack's prompts, tools, and evals (RFC 0010). Reached through a workflow state whose orchestration is 'composition'.

| Property                                                             | Pattern | Type    | Deprecated | Definition | Title/Description                                                                                                                                                                             |
| -------------------------------------------------------------------- | ------- | ------- | ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [version](#compositions_additionalProperties_version )             | No      | const   | No         | -          | Composition format version. Currently 1.                                                                                                                                                      |
| - [description](#compositions_additionalProperties_description )     | No      | string  | No         | -          | Human-readable description of what this composition does.                                                                                                                                     |
| - [durable](#compositions_additionalProperties_durable )             | No      | boolean | No         | -          | When true, the run must survive orchestrator restarts, and a runtime that cannot guarantee that rejects the composition (RFC 0019).                                                           |
| - [input_schema](#compositions_additionalProperties_input_schema )   | No      | string  | No         | -          | Reference to a JSON Schema declaring the structured input shape. Path or fragment reference.                                                                                                  |
| - [output_schema](#compositions_additionalProperties_output_schema ) | No      | string  | No         | -          | Reference to a JSON Schema declaring the structured output shape.                                                                                                                             |
| - [output](#compositions_additionalProperties_output )               | No      | string  | No         | -          | Step ID whose output is the composition's output. If omitted, runtimes should treat the last step's output as the composition output.                                                         |
| + [steps](#compositions_additionalProperties_steps )                 | No      | array   | No         | -          | Ordered array of step definitions. Order is logical; control flow is determined by the steps themselves (sequential by default; branches and parallels alter flow).                           |
| - [engine](#compositions_additionalProperties_engine )               | No      | object  | No         | -          | Runtime-specific configuration (e.g. budgets, telemetry, scheduling hints). Opaque escape hatch with no schema enforcement.                                                                   |
| - [extensions](#compositions_additionalProperties_extensions )       | No      | object  | No         | -          | Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced. |

#### <a name="compositions_additionalProperties_version"></a>16.1.1. Property `PromptPack Specification > compositions > additionalProperties > version`

|              |         |
| ------------ | ------- |
| **Type**     | `const` |
| **Required** | Yes     |

**Description:** Composition format version. Currently 1.

Specific value: `1`

#### <a name="compositions_additionalProperties_description"></a>16.1.2. Property `PromptPack Specification > compositions > additionalProperties > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Human-readable description of what this composition does.

#### <a name="compositions_additionalProperties_durable"></a>16.1.3. Property `PromptPack Specification > compositions > additionalProperties > durable`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `false`   |

**Description:** When true, the run must survive orchestrator restarts, and a runtime that cannot guarantee that rejects the composition (RFC 0019).

#### <a name="compositions_additionalProperties_input_schema"></a>16.1.4. Property `PromptPack Specification > compositions > additionalProperties > input_schema`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Reference to a JSON Schema declaring the structured input shape. Path or fragment reference.

#### <a name="compositions_additionalProperties_output_schema"></a>16.1.5. Property `PromptPack Specification > compositions > additionalProperties > output_schema`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Reference to a JSON Schema declaring the structured output shape.

#### <a name="compositions_additionalProperties_output"></a>16.1.6. Property `PromptPack Specification > compositions > additionalProperties > output`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Step ID whose output is the composition's output. If omitted, runtimes should treat the last step's output as the composition output.

#### <a name="compositions_additionalProperties_steps"></a>16.1.7. Property `PromptPack Specification > compositions > additionalProperties > steps`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | Yes     |

**Description:** Ordered array of step definitions. Order is logical; control flow is determined by the steps themselves (sequential by default; branches and parallels alter flow).

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | 1                  |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                        | Description                                                                                              |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| [Step](#compositions_additionalProperties_steps_items) | A single step in a composition's step graph. The 'kind' discriminator selects the step shape (RFC 0010). |

##### <a name="compositions_additionalProperties_steps_items"></a>16.1.7.1. PromptPack Specification > compositions > additionalProperties > steps > Step

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `combining`      |
| **Required**              | No               |
| **Additional properties** | Any type allowed |
| **Defined in**            | #/$defs/Step     |

**Description:** A single step in a composition's step graph. The 'kind' discriminator selects the step shape (RFC 0010).

| Property                                                                     | Pattern | Type            | Deprecated | Definition               | Title/Description                                                                                                                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------------- | ------- | --------------- | ---------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [id](#compositions_additionalProperties_steps_items_id )                   | No      | string          | No         | -                        | Stable identifier for this step. Must be unique within the composition. Used for output references, eval attachment, and trace records.                                                                                                                                                                                                                               |
| + [kind](#compositions_additionalProperties_steps_items_kind )               | No      | string          | No         | -                        | Step kind. Values defined by this specification: 'prompt', 'agent', 'tool', 'branch', 'parallel', 'foreach' (RFC 0018), 'await_event' (RFC 0019), 'team' (RFC 0022). Any other kind must be vendor-namespaced as 'vendor.kind' (e.g. 'omnia.judge'); an unnamespaced kind outside that set is invalid, so future specification kinds cannot collide with vendor ones. |
| - [description](#compositions_additionalProperties_steps_items_description ) | No      | string          | No         | -                        | -                                                                                                                                                                                                                                                                                                                                                                     |
| - [depends_on](#compositions_additionalProperties_steps_items_depends_on )   | No      | array of string | No         | -                        | Optional explicit predecessor step IDs. If omitted, the step sequentially follows the prior step in steps[]. Required when steps run after a branch or parallel and need to declare a join point.                                                                                                                                                                     |
| - [modifiers](#compositions_additionalProperties_steps_items_modifiers )     | No      | object          | No         | In #/$defs/StepModifiers | Optional declarative modifiers (retry, eval attachment, timeout). Semantics of 'retry' and 'eval' are runtime-defined; 'timeout' is defined by RFC 0019.                                                                                                                                                                                                              |

| One of(Option)                                                            |
| ------------------------------------------------------------------------- |
| [PromptStep](#compositions_additionalProperties_steps_items_oneOf_i0)     |
| [AgentStep](#compositions_additionalProperties_steps_items_oneOf_i1)      |
| [ToolStep](#compositions_additionalProperties_steps_items_oneOf_i2)       |
| [BranchStep](#compositions_additionalProperties_steps_items_oneOf_i3)     |
| [ParallelStep](#compositions_additionalProperties_steps_items_oneOf_i4)   |
| [ForeachStep](#compositions_additionalProperties_steps_items_oneOf_i5)    |
| [AwaitEventStep](#compositions_additionalProperties_steps_items_oneOf_i6) |
| [TeamStep](#compositions_additionalProperties_steps_items_oneOf_i7)       |
| [ExtensionStep](#compositions_additionalProperties_steps_items_oneOf_i8)  |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i0"></a>16.1.7.1.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > PromptStep`

|                           |                    |
| ------------------------- | ------------------ |
| **Type**                  | `object`           |
| **Required**              | No                 |
| **Additional properties** | Any type allowed   |
| **Defined in**            | #/$defs/PromptStep |

**Description:** Step kind 'prompt': a one-shot model invocation against a declared prompt task with an optional output schema. No tool calls.

| Property                                                                                  | Pattern | Type   | Deprecated | Definition           | Title/Description                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------- | ------- | ------ | ---------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i0_kind )                   | No      | const  | No         | -                    | -                                                                                                                                                                                                                                                                                                                                  |
| + [prompt_task](#compositions_additionalProperties_steps_items_oneOf_i0_prompt_task )     | No      | string | No         | -                    | Reference to a prompt key defined in the pack's prompts object.                                                                                                                                                                                                                                                                    |
| - [provider](#compositions_additionalProperties_steps_items_oneOf_i0_provider )           | No      | string | No         | -                    | Key of the provider requirement that runs this step, overriding the provider of the step's prompt_task. Absent means the prompt's provider (RFC 0017).                                                                                                                                                                             |
| - [input](#compositions_additionalProperties_steps_items_oneOf_i0_input )                 | No      | object | No         | In #/$defs/StepInput | Optional input binding, resolved against the composition's input and prior steps' outputs. An object's top-level keys fill the prompt's declared variables of the same name, and the other keys are sent as one JSON object in the user message. A string is always the user message, even if it resolves to an object (RFC 0023). |
| - [output_schema](#compositions_additionalProperties_steps_items_oneOf_i0_output_schema ) | No      | string | No         | -                    | Reference to a JSON Schema for the expected output shape. Runtimes parse the LLM response against this schema.                                                                                                                                                                                                                     |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i0_kind"></a>16.1.7.1.1.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > kind`

|              |         |
| ------------ | ------- |
| **Type**     | `const` |
| **Required** | Yes     |

Specific value: `"prompt"`

###### <a name="compositions_additionalProperties_steps_items_oneOf_i0_prompt_task"></a>16.1.7.1.1.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > prompt_task`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Reference to a prompt key defined in the pack's prompts object.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i0_provider"></a>16.1.7.1.1.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > provider`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Key of the provider requirement that runs this step, overriding the provider of the step's prompt_task. Absent means the prompt's provider (RFC 0017).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i0_input"></a>16.1.7.1.1.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > input`

|                           |                   |
| ------------------------- | ----------------- |
| **Type**                  | `combining`       |
| **Required**              | No                |
| **Additional properties** | Any type allowed  |
| **Defined in**            | #/$defs/StepInput |

**Description:** Optional input binding, resolved against the composition's input and prior steps' outputs. An object's top-level keys fill the prompt's declared variables of the same name, and the other keys are sent as one JSON object in the user message. A string is always the user message, even if it resolves to an object (RFC 0023).

| One of(Option)                                                                   |
| -------------------------------------------------------------------------------- |
| [item 0](#compositions_additionalProperties_steps_items_oneOf_i0_input_oneOf_i0) |
| [item 1](#compositions_additionalProperties_steps_items_oneOf_i0_input_oneOf_i1) |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i0_input_oneOf_i0"></a>16.1.7.1.1.4.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > input > oneOf > item 0`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Reference of the form '`${path.to.value}`'.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i0_input_oneOf_i1"></a>16.1.7.1.1.4.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > input > oneOf > item 1`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

| Property                                                                                           | Pattern | Type   | Deprecated | Definition | Title/Description |
| -------------------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i0_output_schema"></a>16.1.7.1.1.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 0 > output_schema`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Reference to a JSON Schema for the expected output shape. Runtimes parse the LLM response against this schema.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1"></a>16.1.7.1.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > AgentStep`

|                           |                   |
| ------------------------- | ----------------- |
| **Type**                  | `object`          |
| **Required**              | No                |
| **Additional properties** | Any type allowed  |
| **Defined in**            | #/$defs/AgentStep |

**Description:** Step kind 'agent': a bounded LLM-tool loop. Internal to a single composition; distinct from RFC 0007 agents.

| Property                                                                                  | Pattern | Type            | Deprecated | Definition                                                                      | Title/Description                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------- | ------- | --------------- | ---------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i1_kind )                   | No      | const           | No         | -                                                                               | -                                                                                                                                                                                                                                                                                                                                  |
| + [prompt_task](#compositions_additionalProperties_steps_items_oneOf_i1_prompt_task )     | No      | string          | No         | -                                                                               | -                                                                                                                                                                                                                                                                                                                                  |
| - [provider](#compositions_additionalProperties_steps_items_oneOf_i1_provider )           | No      | string          | No         | -                                                                               | Key of the provider requirement that runs this step, overriding the provider of the step's prompt_task. Absent means the prompt's provider (RFC 0017).                                                                                                                                                                             |
| - [input](#compositions_additionalProperties_steps_items_oneOf_i1_input )                 | No      | object          | No         | Same as [input](#compositions_additionalProperties_steps_items_oneOf_i0_input ) | Optional input binding, resolved against the composition's input and prior steps' outputs. An object's top-level keys fill the prompt's declared variables of the same name, and the other keys are sent as one JSON object in the user message. A string is always the user message, even if it resolves to an object (RFC 0023). |
| - [tools](#compositions_additionalProperties_steps_items_oneOf_i1_tools )                 | No      | array of string | No         | -                                                                               | Exactly the tools this agent step gets, whether or not its prompt lists them. Each must be a key in the pack's tools. Absent means the prompt's tools; an empty list means none. The prompt's tool_policy still applies (RFC 0023).                                                                                                |
| - [termination](#compositions_additionalProperties_steps_items_oneOf_i1_termination )     | No      | object          | No         | In #/$defs/TerminationPredicate                                                 | Optional condition under which the loop exits. Absent, or '{}', the step ends when the model returns a response with no tool calls. The runtime bounds the loop (RFC 0020).                                                                                                                                                        |
| - [output_schema](#compositions_additionalProperties_steps_items_oneOf_i1_output_schema ) | No      | string          | No         | -                                                                               | -                                                                                                                                                                                                                                                                                                                                  |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_kind"></a>16.1.7.1.2.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > kind`

|              |         |
| ------------ | ------- |
| **Type**     | `const` |
| **Required** | Yes     |

Specific value: `"agent"`

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_prompt_task"></a>16.1.7.1.2.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > prompt_task`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_provider"></a>16.1.7.1.2.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > provider`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Key of the provider requirement that runs this step, overriding the provider of the step's prompt_task. Absent means the prompt's provider (RFC 0017).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_input"></a>16.1.7.1.2.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > input`

|                           |                                                                        |
| ------------------------- | ---------------------------------------------------------------------- |
| **Type**                  | `combining`                                                            |
| **Required**              | No                                                                     |
| **Additional properties** | Any type allowed                                                       |
| **Same definition as**    | [input](#compositions_additionalProperties_steps_items_oneOf_i0_input) |

**Description:** Optional input binding, resolved against the composition's input and prior steps' outputs. An object's top-level keys fill the prompt's declared variables of the same name, and the other keys are sent as one JSON object in the user message. A string is always the user message, even if it resolves to an object (RFC 0023).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_tools"></a>16.1.7.1.2.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > tools`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Exactly the tools this agent step gets, whether or not its prompt lists them. Each must be a key in the pack's tools. Absent means the prompt's tools; an empty list means none. The prompt's tool_policy still applies (RFC 0023).

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                    | Description |
| ---------------------------------------------------------------------------------- | ----------- |
| [tools items](#compositions_additionalProperties_steps_items_oneOf_i1_tools_items) | -           |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_tools_items"></a>16.1.7.1.2.5.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > tools > tools items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination"></a>16.1.7.1.2.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination`

|                           |                              |
| ------------------------- | ---------------------------- |
| **Type**                  | `object`                     |
| **Required**              | No                           |
| **Additional properties** | Any type allowed             |
| **Defined in**            | #/$defs/TerminationPredicate |

**Description:** Optional condition under which the loop exits. Absent, or '{}', the step ends when the model returns a response with no tool calls. The runtime bounds the loop (RFC 0020).

| Property                                                                                          | Pattern | Type    | Deprecated | Definition          | Title/Description                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------- | ------- | ------- | ---------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [max_steps](#compositions_additionalProperties_steps_items_oneOf_i1_termination_max_steps )     | No      | integer | No         | -                   | DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to. |
| - [tool_called](#compositions_additionalProperties_steps_items_oneOf_i1_termination_tool_called ) | No      | string  | No         | -                   | Tool name; agent terminates when the LLM successfully invokes this tool. With a gate, the step ends only if the gate then passes (RFC 0021).                                                                                                                    |
| - [gate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate )               | No      | object  | No         | In #/$defs/ExitGate | Optional deterministic check that must pass before the step ends (RFC 0021). A runtime that does not implement gates MUST reject the composition at load time.                                                                                                  |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_max_steps"></a>16.1.7.1.2.6.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > max_steps`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to.

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_tool_called"></a>16.1.7.1.2.6.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > tool_called`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Tool name; agent terminates when the LLM successfully invokes this tool. With a gate, the step ends only if the gate then passes (RFC 0021).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate"></a>16.1.7.1.2.6.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Not allowed      |
| **Defined in**            | #/$defs/ExitGate |

**Description:** Optional deterministic check that must pass before the step ends (RFC 0021). A runtime that does not implement gates MUST reject the composition at load time.

| Property                                                                                 | Pattern | Type   | Deprecated | Definition           | Title/Description                                                                                                                                                                   |
| ---------------------------------------------------------------------------------------- | ------- | ------ | ---------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [tool](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_tool ) | No      | string | No         | -                    | Key in the pack's tools. The runtime calls it directly, and does not offer it to the model unless the step also gets it as a tool.                                                  |
| - [args](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_args ) | No      | object | No         | -                    | Argument bindings, as in a tool step. May also reference '`${candidate}`', the output the step would have if it ended now, and, when the step has an output_schema, '`${candidate.X}`'. |
| + [pass](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass ) | No      | object | No         | In #/$defs/Predicate | The step ends only when this is true. May also reference '`${gate.output.X}`', the gate tool's output, and '`${candidate.X}`'.                                                          |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_tool"></a>16.1.7.1.2.6.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > tool`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Key in the pack's tools. The runtime calls it directly, and does not offer it to the model unless the step also gets it as a tool.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_args"></a>16.1.7.1.2.6.3.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > args`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Argument bindings, as in a tool step. May also reference '`${candidate}`', the output the step would have if it ended now, and, when the step has an output_schema, '`${candidate.X}`'.

| Property                                                                                                  | Pattern | Type   | Deprecated | Definition | Title/Description |
| --------------------------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass"></a>16.1.7.1.2.6.3.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass`

|                           |                   |
| ------------------------- | ----------------- |
| **Type**                  | `combining`       |
| **Required**              | Yes               |
| **Additional properties** | Any type allowed  |
| **Defined in**            | #/$defs/Predicate |

**Description:** The step ends only when this is true. May also reference '`${gate.output.X}`', the gate tool's output, and '`${candidate.X}`'.

| One of(Option)                                                                                             |
| ---------------------------------------------------------------------------------------------------------- |
| [ComparePredicate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0) |
| [ExistsPredicate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i1)  |
| [AllOfPredicate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i2)   |
| [AnyOfPredicate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i3)   |
| [NotPredicate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i4)     |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0"></a>16.1.7.1.2.6.3.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > ComparePredicate`

|                           |                          |
| ------------------------- | ------------------------ |
| **Type**                  | `object`                 |
| **Required**              | No                       |
| **Additional properties** | Any type allowed         |
| **Defined in**            | #/$defs/ComparePredicate |

| Property                                                                                                 | Pattern | Type             | Deprecated | Definition | Title/Description                                                                                                             |
| -------------------------------------------------------------------------------------------------------- | ------- | ---------------- | ---------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------- |
| + [path](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0_path )   | No      | string           | No         | -          | Reference to a value via dot-notation against the composition's input and step outputs. Example: '`${classify.output.intent}`'. |
| + [op](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0_op )       | No      | enum (of string) | No         | -          | -                                                                                                                             |
| + [value](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0_value ) | No      | object           | No         | -          | Literal comparison value (string, number, boolean, or array for in/not_in).                                                   |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0_path"></a>16.1.7.1.2.6.3.3.1.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 0 > path`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Reference to a value via dot-notation against the composition's input and step outputs. Example: '`${classify.output.intent}`'.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0_op"></a>16.1.7.1.2.6.3.3.1.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 0 > op`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | Yes                |

Must be one of:
* "equals"
* "not_equals"
* "in"
* "not_in"
* "less_than"
* "less_than_or_equals"
* "greater_than"
* "greater_than_or_equals"

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i0_value"></a>16.1.7.1.2.6.3.3.1.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 0 > value`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | Yes              |
| **Additional properties** | Any type allowed |

**Description:** Literal comparison value (string, number, boolean, or array for in/not_in).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i1"></a>16.1.7.1.2.6.3.3.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > ExistsPredicate`

|                           |                         |
| ------------------------- | ----------------------- |
| **Type**                  | `object`                |
| **Required**              | No                      |
| **Additional properties** | Any type allowed        |
| **Defined in**            | #/$defs/ExistsPredicate |

| Property                                                                                                   | Pattern | Type    | Deprecated | Definition | Title/Description |
| ---------------------------------------------------------------------------------------------------------- | ------- | ------- | ---------- | ---------- | ----------------- |
| + [path](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i1_path )     | No      | string  | No         | -          | -                 |
| + [exists](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i1_exists ) | No      | boolean | No         | -          | -                 |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i1_path"></a>16.1.7.1.2.6.3.3.2.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 1 > path`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i1_exists"></a>16.1.7.1.2.6.3.3.2.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 1 > exists`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | Yes       |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i2"></a>16.1.7.1.2.6.3.3.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > AllOfPredicate`

|                           |                        |
| ------------------------- | ---------------------- |
| **Type**                  | `object`               |
| **Required**              | No                     |
| **Additional properties** | Any type allowed       |
| **Defined in**            | #/$defs/AllOfPredicate |

| Property                                                                                                   | Pattern | Type  | Deprecated | Definition | Title/Description |
| ---------------------------------------------------------------------------------------------------------- | ------- | ----- | ---------- | ---------- | ----------------- |
| + [all_of](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i2_all_of ) | No      | array | No         | -          | -                 |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i2_all_of"></a>16.1.7.1.2.6.3.3.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 2 > all_of`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | Yes     |

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                                                  | Description                                                                         |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [Predicate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i2_all_of_items) | A constrained, declarative branch predicate (RFC 0010). Not an expression language. |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i2_all_of_items"></a>16.1.7.1.2.6.3.3.3.1.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 2 > all_of > Predicate

|                           |                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------- |
| **Type**                  | `combining`                                                                           |
| **Required**              | No                                                                                    |
| **Additional properties** | Any type allowed                                                                      |
| **Same definition as**    | [pass](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass) |

**Description:** A constrained, declarative branch predicate (RFC 0010). Not an expression language.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i3"></a>16.1.7.1.2.6.3.3.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > AnyOfPredicate`

|                           |                        |
| ------------------------- | ---------------------- |
| **Type**                  | `object`               |
| **Required**              | No                     |
| **Additional properties** | Any type allowed       |
| **Defined in**            | #/$defs/AnyOfPredicate |

| Property                                                                                                   | Pattern | Type  | Deprecated | Definition | Title/Description |
| ---------------------------------------------------------------------------------------------------------- | ------- | ----- | ---------- | ---------- | ----------------- |
| + [any_of](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i3_any_of ) | No      | array | No         | -          | -                 |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i3_any_of"></a>16.1.7.1.2.6.3.3.4.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 3 > any_of`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | Yes     |

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                                                  | Description                                                                         |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [Predicate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i3_any_of_items) | A constrained, declarative branch predicate (RFC 0010). Not an expression language. |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i3_any_of_items"></a>16.1.7.1.2.6.3.3.4.1.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 3 > any_of > Predicate

|                           |                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------- |
| **Type**                  | `combining`                                                                           |
| **Required**              | No                                                                                    |
| **Additional properties** | Any type allowed                                                                      |
| **Same definition as**    | [pass](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass) |

**Description:** A constrained, declarative branch predicate (RFC 0010). Not an expression language.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i4"></a>16.1.7.1.2.6.3.3.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > NotPredicate`

|                           |                      |
| ------------------------- | -------------------- |
| **Type**                  | `object`             |
| **Required**              | No                   |
| **Additional properties** | Any type allowed     |
| **Defined in**            | #/$defs/NotPredicate |

| Property                                                                                             | Pattern | Type   | Deprecated | Definition                                                                                     | Title/Description                                                                   |
| ---------------------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| + [not](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i4_not ) | No      | object | No         | Same as [pass](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass ) | A constrained, declarative branch predicate (RFC 0010). Not an expression language. |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass_oneOf_i4_not"></a>16.1.7.1.2.6.3.3.5.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > termination > gate > pass > oneOf > item 4 > not`

|                           |                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------- |
| **Type**                  | `combining`                                                                           |
| **Required**              | Yes                                                                                   |
| **Additional properties** | Any type allowed                                                                      |
| **Same definition as**    | [pass](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass) |

**Description:** A constrained, declarative branch predicate (RFC 0010). Not an expression language.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i1_output_schema"></a>16.1.7.1.2.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 1 > output_schema`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i2"></a>16.1.7.1.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > ToolStep`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |
| **Defined in**            | #/$defs/ToolStep |

**Description:** Step kind 'tool': a deterministic tool invocation called directly by the runtime, not via an LLM tool-call decision.

| Property                                                                | Pattern | Type   | Deprecated | Definition | Title/Description                                                                               |
| ----------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------------------------------------------------------------------------------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i2_kind ) | No      | const  | No         | -          | -                                                                                               |
| + [tool](#compositions_additionalProperties_steps_items_oneOf_i2_tool ) | No      | string | No         | -          | Reference to a tool key defined in the pack's tools object.                                     |
| - [args](#compositions_additionalProperties_steps_items_oneOf_i2_args ) | No      | object | No         | -          | Argument bindings. Variables resolved against the composition's input and prior steps' outputs. |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i2_kind"></a>16.1.7.1.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 2 > kind`

|              |         |
| ------------ | ------- |
| **Type**     | `const` |
| **Required** | Yes     |

Specific value: `"tool"`

###### <a name="compositions_additionalProperties_steps_items_oneOf_i2_tool"></a>16.1.7.1.3.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 2 > tool`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Reference to a tool key defined in the pack's tools object.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i2_args"></a>16.1.7.1.3.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 2 > args`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Argument bindings. Variables resolved against the composition's input and prior steps' outputs.

| Property                                                                                 | Pattern | Type   | Deprecated | Definition | Title/Description |
| ---------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i3"></a>16.1.7.1.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > BranchStep`

|                           |                    |
| ------------------------- | ------------------ |
| **Type**                  | `object`           |
| **Required**              | No                 |
| **Additional properties** | Any type allowed   |
| **Defined in**            | #/$defs/BranchStep |

**Description:** Step kind 'branch': a conditional that picks a successor step based on a constrained predicate.

| Property                                                                          | Pattern | Type   | Deprecated | Definition                                                                                     | Title/Description                                                                   |
| --------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i3_kind )           | No      | const  | No         | -                                                                                              | -                                                                                   |
| + [predicate](#compositions_additionalProperties_steps_items_oneOf_i3_predicate ) | No      | object | No         | Same as [pass](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass ) | A constrained, declarative branch predicate (RFC 0010). Not an expression language. |
| + [then](#compositions_additionalProperties_steps_items_oneOf_i3_then )           | No      | string | No         | -                                                                                              | Step ID to execute when the predicate evaluates true.                               |
| - [else](#compositions_additionalProperties_steps_items_oneOf_i3_else )           | No      | string | No         | -                                                                                              | Step ID to execute when the predicate evaluates false.                              |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i3_kind"></a>16.1.7.1.4.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 3 > kind`

|              |         |
| ------------ | ------- |
| **Type**     | `const` |
| **Required** | Yes     |

Specific value: `"branch"`

###### <a name="compositions_additionalProperties_steps_items_oneOf_i3_predicate"></a>16.1.7.1.4.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 3 > predicate`

|                           |                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------- |
| **Type**                  | `combining`                                                                           |
| **Required**              | Yes                                                                                   |
| **Additional properties** | Any type allowed                                                                      |
| **Same definition as**    | [pass](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate_pass) |

**Description:** A constrained, declarative branch predicate (RFC 0010). Not an expression language.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i3_then"></a>16.1.7.1.4.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 3 > then`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Step ID to execute when the predicate evaluates true.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i3_else"></a>16.1.7.1.4.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 3 > else`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Step ID to execute when the predicate evaluates false.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i4"></a>16.1.7.1.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > ParallelStep`

|                           |                      |
| ------------------------- | -------------------- |
| **Type**                  | `object`             |
| **Required**              | No                   |
| **Additional properties** | Any type allowed     |
| **Defined in**            | #/$defs/ParallelStep |

**Description:** Step kind 'parallel': a static fan-out block whose branches execute concurrently and are merged by a declared reducer.

| Property                                                                        | Pattern | Type   | Deprecated | Definition         | Title/Description                                                                                                             |
| ------------------------------------------------------------------------------- | ------- | ------ | ---------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i4_kind )         | No      | const  | No         | -                  | -                                                                                                                             |
| + [branches](#compositions_additionalProperties_steps_items_oneOf_i4_branches ) | No      | array  | No         | -                  | -                                                                                                                             |
| + [reduce](#compositions_additionalProperties_steps_items_oneOf_i4_reduce )     | No      | object | No         | In #/$defs/Reducer | Names how the outputs of a parallel's branches or a foreach's iterations are merged into a single value (RFC 0010, RFC 0018). |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i4_kind"></a>16.1.7.1.5.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > kind`

|              |         |
| ------------ | ------- |
| **Type**     | `const` |
| **Required** | Yes     |

Specific value: `"parallel"`

###### <a name="compositions_additionalProperties_steps_items_oneOf_i4_branches"></a>16.1.7.1.5.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > branches`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | Yes     |

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | 2                  |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                | Description                                                                                              |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| [Step](#compositions_additionalProperties_steps_items_oneOf_i4_branches_items) | A single step in a composition's step graph. The 'kind' discriminator selects the step shape (RFC 0010). |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i4_branches_items"></a>16.1.7.1.5.2.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > branches > Step

|                           |                                                                                                 |
| ------------------------- | ----------------------------------------------------------------------------------------------- |
| **Type**                  | `combining`                                                                                     |
| **Required**              | No                                                                                              |
| **Additional properties** | Any type allowed                                                                                |
| **Same definition as**    | [compositions_additionalProperties_steps_items](#compositions_additionalProperties_steps_items) |

**Description:** A single step in a composition's step graph. The 'kind' discriminator selects the step shape (RFC 0010).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i4_reduce"></a>16.1.7.1.5.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > reduce`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | Yes              |
| **Additional properties** | Any type allowed |
| **Defined in**            | #/$defs/Reducer  |

**Description:** Names how the outputs of a parallel's branches or a foreach's iterations are merged into a single value (RFC 0010, RFC 0018).

| Property                                                                               | Pattern | Type   | Deprecated | Definition | Title/Description                                                                                                                                                                                                                                                                                                                                                                           |
| -------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [strategy](#compositions_additionalProperties_steps_items_oneOf_i4_reduce_strategy ) | No      | string | No         | -          | v1 conventional values: 'append' (an array of the outputs, one element each), 'replace' (the output at the last position), 'barrier' (an object mapping branch id, or foreach key, to output). Outputs are merged in position order (branch order for parallel, item order for foreach), never completion order (RFC 0018). Free-form string; additional reducers reserved for future RFCs. |
| + [into](#compositions_additionalProperties_steps_items_oneOf_i4_reduce_into )         | No      | string | No         | -          | Field name under which the merged result is placed on the parallel or foreach step's output. Subsequent steps reference it as `${<stepId>.output.<into>}`.                                                                                                                                                                                                                                    |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i4_reduce_strategy"></a>16.1.7.1.5.3.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > reduce > strategy`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** v1 conventional values: 'append' (an array of the outputs, one element each), 'replace' (the output at the last position), 'barrier' (an object mapping branch id, or foreach key, to output). Outputs are merged in position order (branch order for parallel, item order for foreach), never completion order (RFC 0018). Free-form string; additional reducers reserved for future RFCs.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i4_reduce_into"></a>16.1.7.1.5.3.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 4 > reduce > into`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Field name under which the merged result is placed on the parallel or foreach step's output. Subsequent steps reference it as `${<stepId>.output.<into>}`.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5"></a>16.1.7.1.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > ForeachStep`

|                           |                     |
| ------------------------- | ------------------- |
| **Type**                  | `object`            |
| **Required**              | No                  |
| **Additional properties** | Any type allowed    |
| **Defined in**            | #/$defs/ForeachStep |

**Description:** Step kind 'foreach': runs one inner step once per element of a list resolved at run time, and merges the outputs in item order with a declared reducer (RFC 0018).

| Property                                                                          | Pattern | Type    | Deprecated | Definition                                                                        | Title/Description                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------- | ------- | ------- | ---------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i5_kind )           | No      | const   | No         | -                                                                                 | -                                                                                                                                                                                                                                        |
| + [items](#compositions_additionalProperties_steps_items_oneOf_i5_items )         | No      | string  | No         | -                                                                                 | Reference to the list to iterate, e.g. '`${input.services}`'. Resolved once when the step starts; must resolve to an array.                                                                                                                |
| + [as](#compositions_additionalProperties_steps_items_oneOf_i5_as )               | No      | string  | No         | -                                                                                 | Name the inner step uses to read the current element, as '`${<as>}`' or '`${<as>.field}`'. Scoped to the inner step and to 'key'.                                                                                                            |
| - [key](#compositions_additionalProperties_steps_items_oneOf_i5_key )             | No      | string  | No         | -                                                                                 | Optional reference, evaluated per element, giving a stable identity, e.g. '`${service.name}`'. Must resolve to a non-empty string, unique within the list. The iteration's identity is '<id>[<key>]'; without a key it is '<id>[<index>]'. |
| - [max_items](#compositions_additionalProperties_steps_items_oneOf_i5_max_items ) | No      | integer | No         | -                                                                                 | Optional static upper bound on the list's length. A longer list fails the step before any iteration starts.                                                                                                                              |
| + [step](#compositions_additionalProperties_steps_items_oneOf_i5_step )           | No      | object  | No         | In #/$defs/ForeachInnerStep                                                       | The step a foreach runs once per element (RFC 0018). Same shape as a composition step, without 'id' or 'depends_on': its identity is derived from the enclosing foreach and the element. May not be a 'branch' or a 'foreach'.           |
| + [reduce](#compositions_additionalProperties_steps_items_oneOf_i5_reduce )       | No      | object  | No         | Same as [reduce](#compositions_additionalProperties_steps_items_oneOf_i4_reduce ) | Names how the outputs of a parallel's branches or a foreach's iterations are merged into a single value (RFC 0010, RFC 0018).                                                                                                            |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_kind"></a>16.1.7.1.6.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > kind`

|              |         |
| ------------ | ------- |
| **Type**     | `const` |
| **Required** | Yes     |

Specific value: `"foreach"`

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_items"></a>16.1.7.1.6.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > items`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Reference to the list to iterate, e.g. '`${input.services}`'. Resolved once when the step starts; must resolve to an array.

| Restrictions                      |                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^\$\{[^}]+\}$``` [Test](https://regex101.com/?regex=%5E%5C%24%5C%7B%5B%5E%7D%5D%2B%5C%7D%24) |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_as"></a>16.1.7.1.6.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > as`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Name the inner step uses to read the current element, as '`${<as>}`' or '`${<as>.field}`'. Scoped to the inner step and to 'key'.

| Restrictions                      |                                                                                                           |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-zA-Z_][a-zA-Z0-9_]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-zA-Z_%5D%5Ba-zA-Z0-9_%5D%2A%24) |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_key"></a>16.1.7.1.6.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > key`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Optional reference, evaluated per element, giving a stable identity, e.g. '`${service.name}`'. Must resolve to a non-empty string, unique within the list. The iteration's identity is '<id>[<key>]'; without a key it is '<id>[<index>]'.

| Restrictions                      |                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^\$\{[^}]+\}$``` [Test](https://regex101.com/?regex=%5E%5C%24%5C%7B%5B%5E%7D%5D%2B%5C%7D%24) |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_max_items"></a>16.1.7.1.6.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > max_items`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Optional static upper bound on the list's length. A longer list fails the step before any iteration starts.

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step"></a>16.1.7.1.6.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step`

|                           |                          |
| ------------------------- | ------------------------ |
| **Type**                  | `combining`              |
| **Required**              | Yes                      |
| **Additional properties** | Any type allowed         |
| **Defined in**            | #/$defs/ForeachInnerStep |

**Description:** The step a foreach runs once per element (RFC 0018). Same shape as a composition step, without 'id' or 'depends_on': its identity is derived from the enclosing foreach and the element. May not be a 'branch' or a 'foreach'.

| Property                                                                                   | Pattern | Type   | Deprecated | Definition                                                                     | Title/Description                                                                                                         |
| ------------------------------------------------------------------------------------------ | ------- | ------ | ---------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i5_step_kind )               | No      | string | No         | -                                                                              | -                                                                                                                         |
| - [description](#compositions_additionalProperties_steps_items_oneOf_i5_step_description ) | No      | string | No         | -                                                                              | -                                                                                                                         |
| - [modifiers](#compositions_additionalProperties_steps_items_oneOf_i5_step_modifiers )     | No      | object | No         | Same as [modifiers](#compositions_additionalProperties_steps_items_modifiers ) | Declarative annotations on a step. Semantics of 'retry' and 'eval' are runtime-defined; 'timeout' is defined by RFC 0019. |

| One of(Option)                                                                          |
| --------------------------------------------------------------------------------------- |
| [PromptStep](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i0)     |
| [AgentStep](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i1)      |
| [ToolStep](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i2)       |
| [ParallelStep](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i3)   |
| [AwaitEventStep](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4) |
| [TeamStep](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5)       |
| [ExtensionStep](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i6)  |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i0"></a>16.1.7.1.6.6.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > PromptStep`

|                           |                                                                                                                   |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                          |
| **Required**              | No                                                                                                                |
| **Additional properties** | Any type allowed                                                                                                  |
| **Same definition as**    | [compositions_additionalProperties_steps_items_oneOf_i0](#compositions_additionalProperties_steps_items_oneOf_i0) |

**Description:** Step kind 'prompt': a one-shot model invocation against a declared prompt task with an optional output schema. No tool calls.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i1"></a>16.1.7.1.6.6.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > AgentStep`

|                           |                                                                                                                   |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                          |
| **Required**              | No                                                                                                                |
| **Additional properties** | Any type allowed                                                                                                  |
| **Same definition as**    | [compositions_additionalProperties_steps_items_oneOf_i1](#compositions_additionalProperties_steps_items_oneOf_i1) |

**Description:** Step kind 'agent': a bounded LLM-tool loop. Internal to a single composition; distinct from RFC 0007 agents.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i2"></a>16.1.7.1.6.6.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > ToolStep`

|                           |                                                                                                                   |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                          |
| **Required**              | No                                                                                                                |
| **Additional properties** | Any type allowed                                                                                                  |
| **Same definition as**    | [compositions_additionalProperties_steps_items_oneOf_i2](#compositions_additionalProperties_steps_items_oneOf_i2) |

**Description:** Step kind 'tool': a deterministic tool invocation called directly by the runtime, not via an LLM tool-call decision.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i3"></a>16.1.7.1.6.6.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > ParallelStep`

|                           |                                                                                                                   |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                          |
| **Required**              | No                                                                                                                |
| **Additional properties** | Any type allowed                                                                                                  |
| **Same definition as**    | [compositions_additionalProperties_steps_items_oneOf_i4](#compositions_additionalProperties_steps_items_oneOf_i4) |

**Description:** Step kind 'parallel': a static fan-out block whose branches execute concurrently and are merged by a declared reducer.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4"></a>16.1.7.1.6.6.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > AwaitEventStep`

|                           |                        |
| ------------------------- | ---------------------- |
| **Type**                  | `object`               |
| **Required**              | No                     |
| **Additional properties** | Any type allowed       |
| **Defined in**            | #/$defs/AwaitEventStep |

**Description:** Step kind 'await_event': waits until a named external event is delivered to the run, and outputs its payload (RFC 0019).

| Property                                                                                                  | Pattern | Type   | Deprecated | Definition | Title/Description                                                                                                               |
| --------------------------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4_kind )                     | No      | const  | No         | -          | -                                                                                                                               |
| + [event](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4_event )                   | No      | string | No         | -          | Name of the event the step waits for.                                                                                           |
| + [payload_schema](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4_payload_schema ) | No      | string | No         | -          | Reference to a JSON Schema the event payload must conform to. A non-conforming delivery is rejected and the step keeps waiting. |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4_kind"></a>16.1.7.1.6.6.5.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 4 > kind`

|              |         |
| ------------ | ------- |
| **Type**     | `const` |
| **Required** | Yes     |

Specific value: `"await_event"`

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4_event"></a>16.1.7.1.6.6.5.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 4 > event`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Name of the event the step waits for.

| Restrictions                      |                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-zA-Z_][a-zA-Z0-9_.-]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-zA-Z_%5D%5Ba-zA-Z0-9_.-%5D%2A%24) |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4_payload_schema"></a>16.1.7.1.6.6.5.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 4 > payload_schema`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Reference to a JSON Schema the event payload must conform to. A non-conforming delivery is rejected and the step keeps waiting.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5"></a>16.1.7.1.6.6.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > TeamStep`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |
| **Defined in**            | #/$defs/TeamStep |

**Description:** Step kind 'team': gives a goal to several agents, which organize the work through a shared board (RFC 0022).

| Property                                                                                                | Pattern | Type             | Deprecated | Definition                                                                                | Title/Description                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------- | ------- | ---------------- | ---------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_kind )                   | No      | const            | No         | -                                                                                         | -                                                                                                                                                                                        |
| + [goal](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_goal )                   | No      | object           | No         | Same as [input](#compositions_additionalProperties_steps_items_oneOf_i0_input )           | What the team must achieve. Every member receives it. As with a step's input, an object fills the declared variables of each role's prompt, and a string is the user message (RFC 0023). |
| + [roles](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_roles )                 | No      | array of string  | No         | -                                                                                         | Prompt keys that members of this team may run.                                                                                                                                           |
| + [start](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_start )                 | No      | array of string  | No         | -                                                                                         | Roles present at the beginning, one member per entry. The first entry is the lead, unless 'organize' is 'self'.                                                                          |
| - [organize](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_organize )           | No      | enum (of string) | No         | -                                                                                         | Who may add members, assign tasks and propose the result. 'lead' (the default) is the member started for the first entry in 'start'; 'self' is every member.                             |
| + [output_schema](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_output_schema ) | No      | string           | No         | -                                                                                         | Reference to a JSON Schema for the step's output. A proposal that does not conform is refused.                                                                                           |
| - [gate](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_gate )                   | No      | object           | No         | Same as [gate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate ) | Optional check that a proposed output must pass before the step ends (RFC 0021).                                                                                                         |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_kind"></a>16.1.7.1.6.6.6.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > kind`

|              |         |
| ------------ | ------- |
| **Type**     | `const` |
| **Required** | Yes     |

Specific value: `"team"`

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_goal"></a>16.1.7.1.6.6.6.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > goal`

|                           |                                                                        |
| ------------------------- | ---------------------------------------------------------------------- |
| **Type**                  | `combining`                                                            |
| **Required**              | Yes                                                                    |
| **Additional properties** | Any type allowed                                                       |
| **Same definition as**    | [input](#compositions_additionalProperties_steps_items_oneOf_i0_input) |

**Description:** What the team must achieve. Every member receives it. As with a step's input, an object fills the declared variables of each role's prompt, and a string is the user message (RFC 0023).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_roles"></a>16.1.7.1.6.6.6.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > roles`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | Yes               |

**Description:** Prompt keys that members of this team may run.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | 1                  |
| **Max items**        | N/A                |
| **Items unicity**    | True               |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                                  | Description |
| ------------------------------------------------------------------------------------------------ | ----------- |
| [roles items](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_roles_items) | -           |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_roles_items"></a>16.1.7.1.6.6.6.3.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > roles > roles items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_start"></a>16.1.7.1.6.6.6.4. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > start`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | Yes               |

**Description:** Roles present at the beginning, one member per entry. The first entry is the lead, unless 'organize' is 'self'.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | 1                  |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                                  | Description |
| ------------------------------------------------------------------------------------------------ | ----------- |
| [start items](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_start_items) | -           |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_start_items"></a>16.1.7.1.6.6.6.4.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > start > start items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_organize"></a>16.1.7.1.6.6.6.5. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > organize`

|              |                    |
| ------------ | ------------------ |
| **Type**     | `enum (of string)` |
| **Required** | No                 |
| **Default**  | `"lead"`           |

**Description:** Who may add members, assign tasks and propose the result. 'lead' (the default) is the member started for the first entry in 'start'; 'self' is every member.

Must be one of:
* "self"
* "lead"

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_output_schema"></a>16.1.7.1.6.6.6.6. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > output_schema`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Reference to a JSON Schema for the step's output. A proposal that does not conform is refused.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5_gate"></a>16.1.7.1.6.6.6.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 5 > gate`

|                           |                                                                                  |
| ------------------------- | -------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                         |
| **Required**              | No                                                                               |
| **Additional properties** | Not allowed                                                                      |
| **Same definition as**    | [gate](#compositions_additionalProperties_steps_items_oneOf_i1_termination_gate) |

**Description:** Optional check that a proposed output must pass before the step ends (RFC 0021).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i6"></a>16.1.7.1.6.6.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > ExtensionStep`

|                           |                       |
| ------------------------- | --------------------- |
| **Type**                  | `object`              |
| **Required**              | No                    |
| **Additional properties** | Any type allowed      |
| **Defined in**            | #/$defs/ExtensionStep |

**Description:** A vendor-namespaced step kind, written 'vendor.kind' (e.g. 'omnia.judge'). The namespace dot keeps extension kinds disjoint from the v1 kinds and from any future unnamespaced kind the specification defines. Fields beyond the common step fields are defined by the runtime that supports the kind, and a composition using one is portable only to runtimes that support it (RFC 0010 Level 3).

| Property                                                                              | Pattern | Type   | Deprecated | Definition | Title/Description |
| ------------------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| + [kind](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i6_kind ) | No      | string | No         | -          | -                 |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i6_kind"></a>16.1.7.1.6.6.7.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > oneOf > item 6 > kind`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

| Restrictions                      |                                                                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-z][a-z0-9_-]*\.[a-z][a-z0-9_.-]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-z%5D%5Ba-z0-9_-%5D%2A%5C.%5Ba-z%5D%5Ba-z0-9_.-%5D%2A%24) |

###### <a name="autogenerated_heading_6"></a>16.1.7.1.6.6.8. Must **not** be

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `combining`      |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

| Any of(Option)                                                                      |
| ----------------------------------------------------------------------------------- |
| [item 0](#compositions_additionalProperties_steps_items_oneOf_i5_step_not_anyOf_i0) |
| [item 1](#compositions_additionalProperties_steps_items_oneOf_i5_step_not_anyOf_i1) |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_not_anyOf_i0"></a>16.1.7.1.6.6.8.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > not > anyOf > item 0`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

###### <a name="autogenerated_heading_7"></a>16.1.7.1.6.6.8.1.1. The following properties are required
* id

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_not_anyOf_i1"></a>16.1.7.1.6.6.8.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > not > anyOf > item 1`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

###### <a name="autogenerated_heading_8"></a>16.1.7.1.6.6.8.2.1. The following properties are required
* depends_on

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_kind"></a>16.1.7.1.6.6.9. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > kind`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_description"></a>16.1.7.1.6.6.10. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_step_modifiers"></a>16.1.7.1.6.6.11. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > step > modifiers`

|                           |                                                                       |
| ------------------------- | --------------------------------------------------------------------- |
| **Type**                  | `object`                                                              |
| **Required**              | No                                                                    |
| **Additional properties** | Any type allowed                                                      |
| **Same definition as**    | [modifiers](#compositions_additionalProperties_steps_items_modifiers) |

**Description:** Declarative annotations on a step. Semantics of 'retry' and 'eval' are runtime-defined; 'timeout' is defined by RFC 0019.

###### <a name="compositions_additionalProperties_steps_items_oneOf_i5_reduce"></a>16.1.7.1.6.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > item 5 > reduce`

|                           |                                                                          |
| ------------------------- | ------------------------------------------------------------------------ |
| **Type**                  | `object`                                                                 |
| **Required**              | Yes                                                                      |
| **Additional properties** | Any type allowed                                                         |
| **Same definition as**    | [reduce](#compositions_additionalProperties_steps_items_oneOf_i4_reduce) |

**Description:** Names how the outputs of a parallel's branches or a foreach's iterations are merged into a single value (RFC 0010, RFC 0018).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i6"></a>16.1.7.1.7. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > AwaitEventStep`

|                           |                                                                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                                                      |
| **Required**              | No                                                                                                                                            |
| **Additional properties** | Any type allowed                                                                                                                              |
| **Same definition as**    | [compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i4) |

**Description:** Step kind 'await_event': waits until a named external event is delivered to the run, and outputs its payload (RFC 0019).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i7"></a>16.1.7.1.8. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > TeamStep`

|                           |                                                                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                                                      |
| **Required**              | No                                                                                                                                            |
| **Additional properties** | Any type allowed                                                                                                                              |
| **Same definition as**    | [compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i5) |

**Description:** Step kind 'team': gives a goal to several agents, which organize the work through a shared board (RFC 0022).

###### <a name="compositions_additionalProperties_steps_items_oneOf_i8"></a>16.1.7.1.9. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > oneOf > ExtensionStep`

|                           |                                                                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Type**                  | `object`                                                                                                                                      |
| **Required**              | No                                                                                                                                            |
| **Additional properties** | Any type allowed                                                                                                                              |
| **Same definition as**    | [compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i6](#compositions_additionalProperties_steps_items_oneOf_i5_step_oneOf_i6) |

**Description:** A vendor-namespaced step kind, written 'vendor.kind' (e.g. 'omnia.judge'). The namespace dot keeps extension kinds disjoint from the v1 kinds and from any future unnamespaced kind the specification defines. Fields beyond the common step fields are defined by the runtime that supports the kind, and a composition using one is portable only to runtimes that support it (RFC 0010 Level 3).

###### <a name="compositions_additionalProperties_steps_items_id"></a>16.1.7.1.10. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > id`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Stable identifier for this step. Must be unique within the composition. Used for output references, eval attachment, and trace records.

| Restrictions                      |                                                                                                           |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-zA-Z_][a-zA-Z0-9_]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-zA-Z_%5D%5Ba-zA-Z0-9_%5D%2A%24) |

###### <a name="compositions_additionalProperties_steps_items_kind"></a>16.1.7.1.11. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > kind`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Step kind. Values defined by this specification: 'prompt', 'agent', 'tool', 'branch', 'parallel', 'foreach' (RFC 0018), 'await_event' (RFC 0019), 'team' (RFC 0022). Any other kind must be vendor-namespaced as 'vendor.kind' (e.g. 'omnia.judge'); an unnamespaced kind outside that set is invalid, so future specification kinds cannot collide with vendor ones.

###### <a name="compositions_additionalProperties_steps_items_description"></a>16.1.7.1.12. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="compositions_additionalProperties_steps_items_depends_on"></a>16.1.7.1.13. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > depends_on`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Optional explicit predecessor step IDs. If omitted, the step sequentially follows the prior step in steps[]. Required when steps run after a branch or parallel and need to declare a join point.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                     | Description |
| ----------------------------------------------------------------------------------- | ----------- |
| [depends_on items](#compositions_additionalProperties_steps_items_depends_on_items) | -           |

###### <a name="compositions_additionalProperties_steps_items_depends_on_items"></a>16.1.7.1.13.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > depends_on > depends_on items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

###### <a name="compositions_additionalProperties_steps_items_modifiers"></a>16.1.7.1.14. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers`

|                           |                       |
| ------------------------- | --------------------- |
| **Type**                  | `object`              |
| **Required**              | No                    |
| **Additional properties** | Any type allowed      |
| **Defined in**            | #/$defs/StepModifiers |

**Description:** Optional declarative modifiers (retry, eval attachment, timeout). Semantics of 'retry' and 'eval' are runtime-defined; 'timeout' is defined by RFC 0019.

| Property                                                                       | Pattern | Type            | Deprecated | Definition | Title/Description                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------------------ | ------- | --------------- | ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [retry](#compositions_additionalProperties_steps_items_modifiers_retry )     | No      | object          | No         | -          | Declares that the step may be retried. The number of attempts is runtime policy; 'retry: {}' is valid. A runtime MUST NOT retry an attempt that failed as 'budget_exhausted' (RFC 0020).                                                                                                       |
| - [timeout](#compositions_additionalProperties_steps_items_modifiers_timeout ) | No      | object          | No         | -          | A deadline with a declared alternative: if the step has no outcome in time, waiting included, the 'on_timeout' step runs instead (RFC 0019). Top-level steps only. A plain time limit is runtime policy (RFC 0020). A runtime that does not implement it rejects the composition at load time. |
| - [eval](#compositions_additionalProperties_steps_items_modifiers_eval )       | No      | array of string | No         | -          | References to eval keys defined in the pack's evals object (RFC 0006). Runtimes may execute these inline or post-Send.                                                                                                                                                                         |

###### <a name="compositions_additionalProperties_steps_items_modifiers_retry"></a>16.1.7.1.14.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > retry`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Declares that the step may be retried. The number of attempts is runtime policy; 'retry: {}' is valid. A runtime MUST NOT retry an attempt that failed as 'budget_exhausted' (RFC 0020).

| Property                                                                                       | Pattern | Type    | Deprecated | Definition | Title/Description                                                                                                                                                                                                                                               |
| ---------------------------------------------------------------------------------------------- | ------- | ------- | ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [max_attempts](#compositions_additionalProperties_steps_items_modifiers_retry_max_attempts ) | No      | integer | No         | -          | DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to. |

###### <a name="compositions_additionalProperties_steps_items_modifiers_retry_max_attempts"></a>16.1.7.1.14.1.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > retry > max_attempts`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** DEPRECATED as of v1.10.0, removed in v2.0.0 (RFC 0020). Resource limits are runtime policy: runtimes bound every loop and report a stop at a limit as 'budget_exhausted'. Runtimes MUST NOT use this value as a limit unless an operator setting tells them to.

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="compositions_additionalProperties_steps_items_modifiers_timeout"></a>16.1.7.1.14.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > timeout`

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | No          |
| **Additional properties** | Not allowed |

**Description:** A deadline with a declared alternative: if the step has no outcome in time, waiting included, the 'on_timeout' step runs instead (RFC 0019). Top-level steps only. A plain time limit is runtime policy (RFC 0020). A runtime that does not implement it rejects the composition at load time.

| Property                                                                                     | Pattern | Type    | Deprecated | Definition | Title/Description                                                                                                  |
| -------------------------------------------------------------------------------------------- | ------- | ------- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------ |
| + [seconds](#compositions_additionalProperties_steps_items_modifiers_timeout_seconds )       | No      | integer | No         | -          | Time limit for the step, all retry attempts and any waiting included, measured from dispatch of the first attempt. |
| + [on_timeout](#compositions_additionalProperties_steps_items_modifiers_timeout_on_timeout ) | No      | string  | No         | -          | ID of a step that runs only if the timeout expires (RFC 0019).                                                     |

###### <a name="compositions_additionalProperties_steps_items_modifiers_timeout_seconds"></a>16.1.7.1.14.2.1. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > timeout > seconds`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | Yes       |

**Description:** Time limit for the step, all retry attempts and any waiting included, measured from dispatch of the first attempt.

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="compositions_additionalProperties_steps_items_modifiers_timeout_on_timeout"></a>16.1.7.1.14.2.2. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > timeout > on_timeout`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** ID of a step that runs only if the timeout expires (RFC 0019).

| Restrictions                      |                                                                                                           |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-zA-Z_][a-zA-Z0-9_]*$``` [Test](https://regex101.com/?regex=%5E%5Ba-zA-Z_%5D%5Ba-zA-Z0-9_%5D%2A%24) |

###### <a name="compositions_additionalProperties_steps_items_modifiers_eval"></a>16.1.7.1.14.3. Property `PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > eval`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** References to eval keys defined in the pack's evals object (RFC 0006). Runtimes may execute these inline or post-Send.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                   | Description |
| --------------------------------------------------------------------------------- | ----------- |
| [eval items](#compositions_additionalProperties_steps_items_modifiers_eval_items) | -           |

###### <a name="compositions_additionalProperties_steps_items_modifiers_eval_items"></a>16.1.7.1.14.3.1. PromptPack Specification > compositions > additionalProperties > steps > steps items > modifiers > eval > eval items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

#### <a name="compositions_additionalProperties_engine"></a>16.1.8. Property `PromptPack Specification > compositions > additionalProperties > engine`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Runtime-specific configuration (e.g. budgets, telemetry, scheduling hints). Opaque escape hatch with no schema enforcement.

| Property                                                              | Pattern | Type   | Deprecated | Definition | Title/Description |
| --------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

#### <a name="compositions_additionalProperties_extensions"></a>16.1.9. Property `PromptPack Specification > compositions > additionalProperties > extensions`

|                           |                  |
| ------------------------- | ---------------- |
| **Type**                  | `object`         |
| **Required**              | No               |
| **Additional properties** | Any type allowed |

**Description:** Opaque policy annotations about this object (RFC 0016). Never interpreted by this specification and never passed to a scorer, guardrail or model as configuration. Keys SHOULD be namespaced.

| Property                                                                  | Pattern | Type   | Deprecated | Definition | Title/Description |
| ------------------------------------------------------------------------- | ------- | ------ | ---------- | ---------- | ----------------- |
| - - additionalProperties | No      | object | No         | -          | -                 |

## <a name="requires"></a>17. Property `PromptPack Specification > requires`

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | No          |
| **Additional properties** | Not allowed |

**Description:** External resources the pack needs to run (RFC 0012). Optional; when present, validated strictly. Reserved for future requirement categories (e.g. tools, skills).

| Property                            | Pattern | Type  | Deprecated | Definition | Title/Description                                                                                                                           |
| ----------------------------------- | ------- | ----- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| - [providers](#requires_providers ) | No      | array | No         | -          | Logical model-provider requirements. Each entry is a string shorthand (an 'llm' requirement with that key) or a ProviderRequirement object. |

### <a name="requires_providers"></a>17.1. Property `PromptPack Specification > requires > providers`

|              |         |
| ------------ | ------- |
| **Type**     | `array` |
| **Required** | No      |

**Description:** Logical model-provider requirements. Each entry is a string shorthand (an 'llm' requirement with that key) or a ProviderRequirement object.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                  | Description                                                                                                         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| [ProviderRequirement](#requires_providers_items) | A logical model-provider requirement (RFC 0012). A bare string is shorthand for an 'llm' requirement with that key. |

#### <a name="requires_providers_items"></a>17.1.1. PromptPack Specification > requires > providers > ProviderRequirement

|                           |                             |
| ------------------------- | --------------------------- |
| **Type**                  | `combining`                 |
| **Required**              | No                          |
| **Additional properties** | Any type allowed            |
| **Defined in**            | #/$defs/ProviderRequirement |

**Description:** A logical model-provider requirement (RFC 0012). A bare string is shorthand for an 'llm' requirement with that key.

| One of(Option)                               |
| -------------------------------------------- |
| [item 0](#requires_providers_items_oneOf_i0) |
| [item 1](#requires_providers_items_oneOf_i1) |

##### <a name="requires_providers_items_oneOf_i0"></a>17.1.1.1. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 0`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Shorthand: the requirement key. Expands to a required 'llm' requirement with that key (role 'llm', required true).

##### <a name="requires_providers_items_oneOf_i1"></a>17.1.1.2. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1`

|                           |             |
| ------------------------- | ----------- |
| **Type**                  | `object`    |
| **Required**              | No          |
| **Additional properties** | Not allowed |

| Property                                                           | Pattern | Type    | Deprecated | Definition                      | Title/Description                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------ | ------- | ------- | ---------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + [key](#requires_providers_items_oneOf_i1_key )                   | No      | string  | No         | -                               | Logical name the runtime resolves this provider by (e.g. 'default', 'embeddings', 'judge'). 'default' is reserved for the primary LLM.                                                                                                                                                                                                                                                                                                               |
| + [role](#requires_providers_items_oneOf_i1_role )                 | No      | string  | No         | -                               | The kind of model required. Open set; runtimes MAY extend (validators must not reject unknown roles). Suggested values (PromptKit roles): 'llm', 'embedding', 'tts', 'stt', 'image', 'inference'.                                                                                                                                                                                                                                                    |
| - [required](#requires_providers_items_oneOf_i1_required )         | No      | boolean | No         | -                               | Whether the pack cannot run without this provider. Optional requirements degrade features rather than blocking startup.                                                                                                                                                                                                                                                                                                                              |
| - [description](#requires_providers_items_oneOf_i1_description )   | No      | string  | No         | -                               | Human-readable explanation of the provider's purpose and the capabilities it should have.                                                                                                                                                                                                                                                                                                                                                            |
| - [capabilities](#requires_providers_items_oneOf_i1_capabilities ) | No      | object  | No         | In #/$defs/ProviderCapabilities | Structured, advisory capabilities the satisfying provider should have (RFC 0012). The well-known fields below are validated when present, but the object is OPEN: provider- or role-specific capabilities (a 'role: inference' provider may expose anything) may be added as extra keys with any shape. Custom keys SHOULD be namespaced (e.g. 'x-' prefix) to avoid clashing with fields the spec may define later. All listed fields are optional. |

###### <a name="requires_providers_items_oneOf_i1_key"></a>17.1.1.2.1. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > key`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** Logical name the runtime resolves this provider by (e.g. 'default', 'embeddings', 'judge'). 'default' is reserved for the primary LLM.

| Restrictions                      |                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-zA-Z0-9_-]+$``` [Test](https://regex101.com/?regex=%5E%5Ba-zA-Z0-9_-%5D%2B%24) |

###### <a name="requires_providers_items_oneOf_i1_role"></a>17.1.1.2.2. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > role`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | Yes      |

**Description:** The kind of model required. Open set; runtimes MAY extend (validators must not reject unknown roles). Suggested values (PromptKit roles): 'llm', 'embedding', 'tts', 'stt', 'image', 'inference'.

**Examples:**

```json
"llm"
```

```json
"embedding"
```

```json
"tts"
```

```json
"stt"
```

```json
"image"
```

```json
"inference"
```

###### <a name="requires_providers_items_oneOf_i1_required"></a>17.1.1.2.3. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > required`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |
| **Default**  | `true`    |

**Description:** Whether the pack cannot run without this provider. Optional requirements degrade features rather than blocking startup.

###### <a name="requires_providers_items_oneOf_i1_description"></a>17.1.1.2.4. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > description`

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

**Description:** Human-readable explanation of the provider's purpose and the capabilities it should have.

###### <a name="requires_providers_items_oneOf_i1_capabilities"></a>17.1.1.2.5. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities`

|                           |                              |
| ------------------------- | ---------------------------- |
| **Type**                  | `object`                     |
| **Required**              | No                           |
| **Additional properties** | Any type allowed             |
| **Defined in**            | #/$defs/ProviderCapabilities |

**Description:** Structured, advisory capabilities the satisfying provider should have (RFC 0012). The well-known fields below are validated when present, but the object is OPEN: provider- or role-specific capabilities (a 'role: inference' provider may expose anything) may be added as extra keys with any shape. Custom keys SHOULD be namespaced (e.g. 'x-' prefix) to avoid clashing with fields the spec may define later. All listed fields are optional.

| Property                                                                                        | Pattern | Type            | Deprecated | Definition | Title/Description                                                                                                                                                      |
| ----------------------------------------------------------------------------------------------- | ------- | --------------- | ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| - [modalities](#requires_providers_items_oneOf_i1_capabilities_modalities )                     | No      | array of string | No         | -          | Media types the provider must handle. Reuses the media-type vocabulary (MediaConfig.supported_types, RFC 0004). Common: 'text', 'image', 'audio', 'video', 'document'. |
| - [min_context_tokens](#requires_providers_items_oneOf_i1_capabilities_min_context_tokens )     | No      | integer         | No         | -          | Minimum context window, in tokens, the provider must support.                                                                                                          |
| - [tool_use](#requires_providers_items_oneOf_i1_capabilities_tool_use )                         | No      | boolean         | No         | -          | Whether the provider must support tool/function calling.                                                                                                               |
| - [structured_output](#requires_providers_items_oneOf_i1_capabilities_structured_output )       | No      | boolean         | No         | -          | Whether the provider must support structured/JSON output.                                                                                                              |
| - [embedding_dimensions](#requires_providers_items_oneOf_i1_capabilities_embedding_dimensions ) | No      | integer         | No         | -          | Required embedding vector dimensionality (for role 'embedding').                                                                                                       |
| - - additionalProperties                     | No      | object          | No         | -          | -                                                                                                                                                                      |

###### <a name="requires_providers_items_oneOf_i1_capabilities_modalities"></a>17.1.1.2.5.1. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > modalities`

|              |                   |
| ------------ | ----------------- |
| **Type**     | `array of string` |
| **Required** | No                |

**Description:** Media types the provider must handle. Reuses the media-type vocabulary (MediaConfig.supported_types, RFC 0004). Common: 'text', 'image', 'audio', 'video', 'document'.

|                      | Array restrictions |
| -------------------- | ------------------ |
| **Min items**        | N/A                |
| **Max items**        | N/A                |
| **Items unicity**    | False              |
| **Additional items** | False              |
| **Tuple validation** | See below          |

| Each item of this array must be                                                      | Description |
| ------------------------------------------------------------------------------------ | ----------- |
| [modalities items](#requires_providers_items_oneOf_i1_capabilities_modalities_items) | -           |

###### <a name="requires_providers_items_oneOf_i1_capabilities_modalities_items"></a>17.1.1.2.5.1.1. PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > modalities > modalities items

|              |          |
| ------------ | -------- |
| **Type**     | `string` |
| **Required** | No       |

| Restrictions                      |                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------- |
| **Must match regular expression** | ```^[a-z0-9_]+$``` [Test](https://regex101.com/?regex=%5E%5Ba-z0-9_%5D%2B%24) |

###### <a name="requires_providers_items_oneOf_i1_capabilities_min_context_tokens"></a>17.1.1.2.5.2. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > min_context_tokens`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Minimum context window, in tokens, the provider must support.

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

###### <a name="requires_providers_items_oneOf_i1_capabilities_tool_use"></a>17.1.1.2.5.3. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > tool_use`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |

**Description:** Whether the provider must support tool/function calling.

###### <a name="requires_providers_items_oneOf_i1_capabilities_structured_output"></a>17.1.1.2.5.4. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > structured_output`

|              |           |
| ------------ | --------- |
| **Type**     | `boolean` |
| **Required** | No        |

**Description:** Whether the provider must support structured/JSON output.

###### <a name="requires_providers_items_oneOf_i1_capabilities_embedding_dimensions"></a>17.1.1.2.5.5. Property `PromptPack Specification > requires > providers > providers items > oneOf > item 1 > capabilities > embedding_dimensions`

|              |           |
| ------------ | --------- |
| **Type**     | `integer` |
| **Required** | No        |

**Description:** Required embedding vector dimensionality (for role 'embedding').

| Restrictions |        |
| ------------ | ------ |
| **Minimum**  | &ge; 1 |

----------------------------------------------------------------------------------------------------------------------------
Generated using [json-schema-for-humans](https://github.com/coveooss/json-schema-for-humans) on 2026-12-30 at 19:32:28 +0000
