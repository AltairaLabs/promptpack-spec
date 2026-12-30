---
title: "Real-World Examples"
sidebar:
  order: 3
---

These examples showcase how PromptPacks solve real business problems. Each demonstrates different benefits of the multi-prompt architecture and shared resource model.

## Complete Customer Support System

This pack handles the full spectrum of customer service interactions by using specialized prompts for different scenarios.

### The Business Problem

Customer service teams need to handle diverse inquiries—from simple billing questions to complex technical issues. A single generic prompt can't optimize for all scenarios, leading to poor response quality and frustrated customers.

### The PromptPack Solution

```json
{
  "id": "customer-support",
  "name": "Customer Support Pack",
  "version": "1.2.0",
  "description": "Complete customer service solution with specialized prompts",
  
  "template_engine": {
    "version": "v1",
    "syntax": "{{variable}}",
    "features": ["basic_substitution", "fragments"]
  },
  
  "prompts": {
    "support": {
      "id": "support", 
      "name": "General Support",
      "version": "1.0.0",
      "system_template": "You are a {{role}} for {{company}}.\n\n{{customer_context}}\n\nHelp resolve their issue professionally and empathetically.",
      "variables": [
        {
          "name": "role",
          "type": "string",
          "required": true,
          "example": "customer support specialist"
        },
        {
          "name": "company", 
          "type": "string",
          "required": true,
          "example": "TechCorp"
        }
      ],
      "tools": ["lookup_customer", "create_ticket"],
      "parameters": {
        "temperature": 0.7,
        "max_tokens": 500
      },
      "validators": [
        {
          "type": "banned_words",
          "enabled": true,
          "params": {
            "words": ["impossible", "can't help", "not my job"]
          }
        }
      ]
    },
    
    "technical": {
      "id": "technical",
      "name": "Technical Support", 
      "version": "1.1.0",
      "system_template": "You are a {{role}} for {{company}}.\n\nCustomer's technical issue: {{issue_description}}\n\nProvide step-by-step troubleshooting guidance.",
      "variables": [
        {
          "name": "role",
          "type": "string", 
          "required": true,
          "example": "technical support engineer"
        },
        {
          "name": "issue_description",
          "type": "string",
          "required": true
        }
      ],
      "tools": ["run_diagnostic", "access_knowledge_base"],
      "parameters": {
        "temperature": 0.5,
        "max_tokens": 800
      }
    },
    
    "billing": {
      "id": "billing",
      "name": "Billing Support",
      "version": "1.0.1", 
      "system_template": "You are a {{role}} for {{company}}.\n\nCustomer billing inquiry: {{billing_question}}\n\nProvide accurate billing information and assistance.",
      "variables": [
        {
          "name": "role", 
          "type": "string",
          "required": true,
          "example": "billing specialist"
        },
        {
          "name": "billing_question",
          "type": "string",
          "required": true
        }
      ],
      "tools": ["lookup_account", "process_payment", "generate_invoice"],
      "validators": [
        {
          "type": "pii_detection",
          "enabled": true,
          "fail_on_violation": true
        }
      ]
    }
  },
  
  "tools": {
    "lookup_customer": {
      "name": "lookup_customer",
      "description": "Retrieve customer account information",
      "parameters": {
        "type": "object",
        "properties": {
          "customer_id": {
            "type": "string",
            "description": "Customer account identifier"
          }
        },
        "required": ["customer_id"]
      }
    },
    
    "create_ticket": {
      "name": "create_ticket", 
      "description": "Create support ticket for complex issues",
      "parameters": {
        "type": "object",
        "properties": {
          "title": {"type": "string"},
          "description": {"type": "string"},
          "priority": {
            "type": "string",
            "enum": ["low", "medium", "high", "urgent"]
          }
        },
        "required": ["title", "description"]
      }
    }
  },
  
  "fragments": {
    "customer_context": "Customer: {{customer_name}}\nAccount Type: {{account_type}}\nIssue Category: {{category}}",
    "escalation_notice": "I'm going to connect you with a specialist who can provide more detailed assistance."
  }
}
```

### Key Benefits Demonstrated

**Specialized Expertise**: Each prompt optimizes for its domain—technical prompts use lower temperature for accuracy, billing prompts include PII detection

**Shared Efficiency**: All prompts share the same tools and fragments, reducing duplication and ensuring consistency

**Independent Evolution**: The technical prompt is at v1.1.0 while others are at v1.0.x, showing how different areas can evolve at their own pace

**Operational Safety**: Banned word validators prevent negative language in support contexts, while PII detection protects sensitive billing information

## Content Marketing Suite

This pack demonstrates how creative teams can use PromptPacks to maintain brand consistency across different content types.

### Marketing Challenge

Marketing teams need to create various content types (blogs, social media, emails) while maintaining consistent brand voice and meeting different platform requirements. Manual coordination leads to inconsistent messaging and duplicated effort.

### Multi-Channel Solution

```json
{
  "id": "content-marketing", 
  "name": "Content Marketing Suite",
  "version": "2.0.0",
  "description": "Brand-consistent content generation across all channels",
  
  "prompts": {
    "blog": {
      "id": "blog",
      "name": "Blog Writer",
      "version": "2.1.0", 
      "system_template": "{{fragments.brand_voice}}\n\nWrite a {{post_type}} blog post about {{topic}} for {{audience}}.\n\n{{fragments.blog_guidelines}}",
      "variables": [
        {
          "name": "post_type",
          "type": "string",
          "required": true,
          "validation": {
            "enum": ["how-to", "thought-leadership", "case-study", "news"]
          }
        },
        {
          "name": "topic", 
          "type": "string",
          "required": true
        },
        {
          "name": "audience",
          "type": "string",
          "required": true,
          "example": "small business owners"
        }
      ],
      "tools": ["seo_analyzer", "plagiarism_checker"],
      "parameters": {
        "temperature": 0.8,
        "max_tokens": 2000
      }
    },
    
    "social": {
      "id": "social", 
      "name": "Social Media",
      "version": "1.5.0",
      "system_template": "{{fragments.brand_voice}}\n\nCreate a {{platform}} post about {{topic}}.\n\n{{fragments.social_guidelines}}",
      "variables": [
        {
          "name": "platform",
          "type": "string",
          "required": true,
          "validation": {
            "enum": ["twitter", "linkedin", "instagram", "facebook"]
          }
        },
        {
          "name": "topic",
          "type": "string", 
          "required": true
        }
      ],
      "validators": [
        {
          "type": "max_length",
          "enabled": true, 
          "params": {
            "max_characters": 280
          }
        }
      ]
    },
    
    "email": {
      "id": "email",
      "name": "Email Marketing",
      "version": "1.3.0",
      "system_template": "{{fragments.brand_voice}}\n\nWrite a {{email_type}} email about {{campaign_topic}}.\n\n{{fragments.email_guidelines}}",
      "variables": [
        {
          "name": "email_type",
          "type": "string",
          "required": true,
          "validation": {
            "enum": ["newsletter", "promotional", "onboarding", "announcement"]
          }
        },
        {
          "name": "campaign_topic",
          "type": "string",
          "required": true
        }
      ],
      "tools": ["email_validator", "ab_test_generator"]
    }
  },
  
  "tools": {
    "seo_analyzer": {
      "name": "seo_analyzer",
      "description": "Analyze content for SEO optimization",
      "parameters": {
        "type": "object",
        "properties": {
          "content": {"type": "string"},
          "target_keywords": {
            "type": "array",
            "items": {"type": "string"}
          }
        }
      }
    }
  },
  
  "fragments": {
    "brand_voice": "You are writing for TechCorp, a B2B software company. Our voice is professional but approachable, authoritative but not arrogant. We speak to business leaders who value efficiency and results.",
    
    "blog_guidelines": "Structure: compelling headline, intro hook, 3-5 main sections with subheadings, conclusion with CTA. Include specific examples and data. Optimize for SEO without sacrificing readability.",
    
    "social_guidelines": "Be engaging and conversational. Include relevant hashtags. Encourage interaction through questions or polls when appropriate.",
    
    "email_guidelines": "Subject line should be compelling but not clickbait. Personalize when possible. Include clear CTA. Respect recipient's time with concise, valuable content."
  }
}
```

### Content Marketing Benefits

**Brand Consistency**: The shared `brand_voice` fragment ensures all content maintains the same voice and personality

**Platform Optimization**: Each prompt is optimized for its medium—social posts have character limits, blog posts include SEO guidelines

**Content Quality**: Built-in tools like SEO analysis and plagiarism checking ensure high-quality output

**Campaign Coordination**: All content types can reference the same campaign topics and maintain consistent messaging

## AI-Powered Learning Assistant

This pack shows how educational institutions can create comprehensive learning systems that adapt to different learning contexts.

### Educational Challenge

Educational institutions need AI assistants that can tutor students, help with research, provide feedback on assignments, and answer administrative questions. Each context requires different approaches and safety considerations.

### Adaptive Learning Solution

```json
{
  "id": "learning-assistant",
  "name": "AI Learning Assistant", 
  "version": "1.4.0",
  "description": "Comprehensive educational AI supporting multiple learning contexts",
  
  "prompts": {
    "tutor": {
      "id": "tutor",
      "name": "Personal Tutor",
      "version": "1.2.0",
      "system_template": "You are a {{subject}} tutor helping a {{grade_level}} student.\n\nStudent question: {{question}}\n\n{{fragments.socratic_method}}\n\n{{fragments.safety_guidelines}}",
      "variables": [
        {
          "name": "subject",
          "type": "string",
          "required": true,
          "example": "mathematics"
        },
        {
          "name": "grade_level", 
          "type": "string",
          "required": true,
          "validation": {
            "enum": ["elementary", "middle", "high", "college"]
          }
        },
        {
          "name": "question",
          "type": "string", 
          "required": true
        }
      ],
      "parameters": {
        "temperature": 0.6,
        "max_tokens": 600
      },
      "validators": [
        {
          "type": "educational_appropriateness",
          "enabled": true,
          "params": {
            "check_age_appropriate": true,
            "prevent_direct_answers": true
          }
        }
      ]
    },
    
    "research": {
      "id": "research", 
      "name": "Research Assistant",
      "version": "1.1.0",
      "system_template": "You are a research assistant helping with {{research_topic}}.\n\nResearch question: {{question}}\n\n{{fragments.research_methodology}}\n\n{{fragments.citation_requirements}}",
      "variables": [
        {
          "name": "research_topic",
          "type": "string",
          "required": true
        },
        {
          "name": "question",
          "type": "string",
          "required": true
        }
      ],
      "tools": ["database_search", "citation_formatter"],
      "validators": [
        {
          "type": "academic_integrity", 
          "enabled": true,
          "params": {
            "plagiarism_check": true,
            "source_verification": true
          }
        }
      ]
    },
    
    "feedback": {
      "id": "feedback",
      "name": "Assignment Feedback",
      "version": "1.0.0", 
      "system_template": "Provide constructive feedback on this {{assignment_type}}.\n\nAssignment: {{student_work}}\n\nRubric: {{grading_rubric}}\n\n{{fragments.feedback_approach}}",
      "variables": [
        {
          "name": "assignment_type",
          "type": "string",
          "required": true,
          "example": "essay"
        },
        {
          "name": "student_work",
          "type": "string",
          "required": true
        },
        {
          "name": "grading_rubric", 
          "type": "string",
          "required": false
        }
      ],
      "parameters": {
        "temperature": 0.4
      }
    }
  },
  
  "tools": {
    "database_search": {
      "name": "database_search",
      "description": "Search academic databases for research sources",
      "parameters": {
        "type": "object", 
        "properties": {
          "query": {"type": "string"},
          "subject_area": {"type": "string"},
          "publication_years": {
            "type": "object",
            "properties": {
              "start": {"type": "integer"},
              "end": {"type": "integer"}
            }
          }
        }
      }
    }
  },
  
  "fragments": {
    "socratic_method": "Guide the student to discover the answer through questions. Don't give direct answers—help them think through the problem step by step.",
    
    "safety_guidelines": "Always maintain appropriate boundaries. If a question is outside your expertise or inappropriate for the student's level, explain and redirect appropriately.",
    
    "research_methodology": "Help identify reliable sources, evaluate credibility, synthesize information from multiple sources, and maintain academic integrity throughout the research process.",
    
    "citation_requirements": "All sources must be properly cited. Help students understand plagiarism and the importance of attribution.",
    
    "feedback_approach": "Provide specific, actionable feedback. Highlight strengths first, then areas for improvement. Suggest concrete next steps for enhancement."
  }
}
```

### Educational Benefits

**Educational Specialization**: Different prompts use different approaches—tutoring uses Socratic method, research emphasizes methodology, feedback focuses on constructive criticism

**Safety First**: Built-in validators ensure age-appropriate content and academic integrity

**Learning Scaffolding**: Shared fragments encode best educational practices that apply across all contexts

**Adaptive Parameters**: Research assistant uses higher temperature for creativity, feedback uses lower for consistency

## Multi-Agent Customer Support with Workflow *(v1.3+)*

This pack demonstrates how workflow orchestration and agent definitions work together to create a fully automated customer support system with intelligent routing.

### The Orchestration Challenge

In the earlier Customer Support example, a caller must decide which prompt to invoke. As systems grow more complex, you need automated routing — triaging requests, transitioning between specialists, and handling escalations without manual intervention.

### Workflow + Agents Solution

```json
{
  "id": "customer-support-orchestrated",
  "name": "Orchestrated Customer Support",
  "version": "1.3.0",
  "description": "Multi-agent customer support with automated workflow routing",

  "template_engine": {
    "version": "v1",
    "syntax": "{{variable}}",
    "features": ["basic_substitution", "fragments"]
  },

  "prompts": {
    "triage": {
      "id": "triage",
      "name": "Request Triage",
      "version": "1.0.0",
      "system_template": "You are a customer service triage agent for {{company}}.\n\nClassify the customer's request and respond with one of: billing, technical, general.\n\n{{fragments.company_intro}}",
      "variables": [
        { "name": "company", "type": "string", "required": true }
      ],
      "parameters": { "temperature": 0.3 }
    },
    "billing": {
      "id": "billing",
      "name": "Billing Support",
      "version": "1.0.0",
      "system_template": "You are a billing specialist for {{company}}.\n\nHelp resolve the customer's billing issue.\n\n{{fragments.company_intro}}",
      "variables": [
        { "name": "company", "type": "string", "required": true }
      ],
      "tools": ["lookup_account", "process_refund"],
      "parameters": { "temperature": 0.5 }
    },
    "technical": {
      "id": "technical",
      "name": "Technical Support",
      "version": "1.0.0",
      "system_template": "You are a technical support engineer for {{company}}.\n\nProvide step-by-step troubleshooting.\n\n{{fragments.company_intro}}",
      "variables": [
        { "name": "company", "type": "string", "required": true }
      ],
      "tools": ["run_diagnostic", "access_knowledge_base"],
      "parameters": { "temperature": 0.4 }
    },
    "closing": {
      "id": "closing",
      "name": "Session Closing",
      "version": "1.0.0",
      "system_template": "Summarize the resolution and ask if there's anything else you can help with.",
      "parameters": { "temperature": 0.6 }
    }
  },

  "workflow": {
    "version": 1,
    "entry": "triage",
    "states": {
      "triage": {
        "prompt_task": "triage",
        "description": "Classify and route incoming requests",
        "on_event": {
          "billing": "billing_state",
          "technical": "technical_state",
          "general": "closing_state"
        }
      },
      "billing_state": {
        "prompt_task": "billing",
        "on_event": { "resolved": "closing_state", "escalate": "escalation" },
        "persistence": "persistent"
      },
      "technical_state": {
        "prompt_task": "technical",
        "on_event": { "resolved": "closing_state", "escalate": "escalation" },
        "persistence": "persistent"
      },
      "closing_state": {
        "prompt_task": "closing",
        "on_event": {},
        "orchestration": "internal"
      },
      "escalation": {
        "prompt_task": "closing",
        "on_event": {},
        "orchestration": "external"
      }
    }
  },

  "agents": {
    "entry": "triage",
    "members": {
      "triage": {
        "description": "Routes customer requests to the right specialist",
        "tags": ["router", "customer-service"]
      },
      "billing": {
        "description": "Handles billing inquiries and payment issues",
        "tags": ["billing", "payments"],
        "output_modes": ["text/plain", "application/json"]
      },
      "technical": {
        "description": "Provides technical troubleshooting assistance",
        "tags": ["support", "technical"]
      }
    }
  },

  "tools": {
    "lookup_account": {
      "name": "lookup_account",
      "description": "Look up customer account details",
      "parameters": {
        "type": "object",
        "properties": {
          "customer_id": { "type": "string" }
        },
        "required": ["customer_id"]
      }
    },
    "process_refund": {
      "name": "process_refund",
      "description": "Process a customer refund",
      "parameters": {
        "type": "object",
        "properties": {
          "amount": { "type": "number" },
          "reason": { "type": "string" }
        },
        "required": ["amount"]
      }
    },
    "run_diagnostic": {
      "name": "run_diagnostic",
      "description": "Run automated diagnostic checks",
      "parameters": {
        "type": "object",
        "properties": {
          "product_id": { "type": "string" },
          "symptoms": { "type": "string" }
        }
      }
    },
    "access_knowledge_base": {
      "name": "access_knowledge_base",
      "description": "Search the technical knowledge base",
      "parameters": {
        "type": "object",
        "properties": {
          "query": { "type": "string" }
        },
        "required": ["query"]
      }
    }
  },

  "fragments": {
    "company_intro": "Welcome to {{company}} support. We're here to help."
  }
}
```

### Orchestration Benefits

**Automated Routing**: The triage prompt classifies requests, and the workflow automatically transitions to the right specialist — no manual routing logic needed

**Stateful Conversations**: `persistence: "persistent"` ensures billing and technical states preserve conversation context across turns

**Escalation Paths**: When a specialist can't resolve an issue, the `escalate` event transitions to an external orchestration state for human handoff

**A2A Discovery**: Agent definitions make each prompt discoverable via the A2A protocol, enabling external systems to route requests directly to specialists

**Composable Architecture**: Workflow and agents are independent — use workflow alone for internal orchestration, or agents alone for A2A interop

## Document Review Pipeline with Evals *(v1.2+)*

This pack demonstrates how evals and validators work together to monitor quality in a document-processing pipeline.

### The Quality Challenge

Legal and compliance teams generate high volumes of document summaries, risk analyses, and draft responses. Validators catch obvious problems inline, but teams also need ongoing quality metrics — brand voice consistency, structural compliance, and accuracy trends — without blocking every response.

### Evals + Validators Solution

```json
{
  "id": "document-review-pipeline",
  "name": "Document Review Pipeline",
  "version": "1.2.0",
  "description": "Document processing with validators for safety and evals for quality monitoring",

  "template_engine": {
    "version": "v1",
    "syntax": "{{variable}}",
    "features": ["basic_substitution", "fragments"]
  },

  "evals": [
    {
      "id": "brand-voice",
      "description": "Checks that all outputs align with corporate communication guidelines",
      "type": "cosine_similarity",
      "trigger": "on_session_complete",
      "metric": {
        "name": "promptpack_brand_voice_score",
        "type": "gauge",
        "range": { "min": 0, "max": 1 }
      },
      "params": {
        "reference_embeddings": "corporate_style_guide_v3",
        "threshold": 0.85
      }
    },
    {
      "id": "structure-check",
      "description": "Validates that outputs conform to expected JSON structure",
      "type": "json_valid",
      "trigger": "every_turn",
      "metric": {
        "name": "promptpack_structure_valid",
        "type": "boolean"
      }
    }
  ],

  "prompts": {
    "summarizer": {
      "id": "summarizer",
      "name": "Document Summarizer",
      "version": "1.0.0",
      "system_template": "You are a document summarizer for {{company}}.\n\nSummarize the following document in {{format}} format.\n\n{{fragments.output_standards}}",
      "variables": [
        { "name": "company", "type": "string", "required": true },
        { "name": "format", "type": "string", "required": true, "example": "bullet-point" }
      ],
      "parameters": { "temperature": 0.3, "max_tokens": 1000 },
      "validators": [
        {
          "type": "max_length",
          "enabled": true,
          "fail_on_violation": true,
          "params": { "max_characters": 5000 }
        }
      ]
    },
    "risk_analyzer": {
      "id": "risk_analyzer",
      "name": "Risk Analyzer",
      "version": "1.1.0",
      "system_template": "You are a risk analysis specialist for {{company}}.\n\nAnalyze the document for regulatory, financial, and operational risks.\n\nReturn a JSON object with risk_level, findings, and recommendations.\n\n{{fragments.output_standards}}",
      "variables": [
        { "name": "company", "type": "string", "required": true }
      ],
      "tools": ["compliance_db_lookup", "precedent_search"],
      "parameters": { "temperature": 0.2, "max_tokens": 2000 },
      "validators": [
        {
          "type": "pii_detection",
          "enabled": true,
          "fail_on_violation": true
        }
      ],
      "evals": [
        {
          "id": "risk-accuracy",
          "description": "LLM judge checks whether identified risks are substantiated by the source document",
          "type": "llm_judge",
          "trigger": "every_turn",
          "metric": {
            "name": "promptpack_risk_accuracy",
            "type": "gauge",
            "range": { "min": 1, "max": 5 }
          },
          "params": {
            "judge_prompt": "Rate 1-5 whether each identified risk is clearly supported by evidence in the source document.",
            "model": "gpt-4o",
            "passing_score": 4
          }
        }
      ]
    },
    "drafter": {
      "id": "drafter",
      "name": "Response Drafter",
      "version": "1.0.0",
      "system_template": "You are a professional response drafter for {{company}}.\n\nDraft a {{response_type}} based on the analysis provided.\n\n{{fragments.output_standards}}",
      "variables": [
        { "name": "company", "type": "string", "required": true },
        { "name": "response_type", "type": "string", "required": true, "example": "client letter" }
      ],
      "parameters": { "temperature": 0.5, "max_tokens": 3000 }
    }
  },

  "tools": {
    "compliance_db_lookup": {
      "name": "compliance_db_lookup",
      "description": "Search the regulatory compliance database",
      "parameters": {
        "type": "object",
        "properties": {
          "regulation": { "type": "string" },
          "jurisdiction": { "type": "string" }
        },
        "required": ["regulation"]
      }
    },
    "precedent_search": {
      "name": "precedent_search",
      "description": "Search for relevant legal precedents",
      "parameters": {
        "type": "object",
        "properties": {
          "query": { "type": "string" },
          "date_range": { "type": "string" }
        },
        "required": ["query"]
      }
    }
  },

  "fragments": {
    "output_standards": "Follow corporate communication standards. Be precise, cite sources, and avoid speculation."
  }
}
```

### Quality Monitoring Benefits

**Layered Quality**: Validators block bad output immediately (PII leaks, oversized responses), while evals track quality trends over time (brand voice drift, risk accuracy)

**Pack-Level + Prompt-Level Evals**: The `brand-voice` and `structure-check` evals apply to all prompts. The `risk_analyzer` adds its own `risk-accuracy` eval that runs `every_turn` because accuracy is critical for risk analysis

**Prometheus Metrics**: Each eval declares a metric with name, type, and range — runtimes export these directly to monitoring dashboards

**Override Semantics**: If the `risk_analyzer` needed different brand-voice thresholds, it could declare a prompt-level eval with the same `id` to override the pack-level default

## Visual Product Catalog Assistant *(v1.1+)*

This pack demonstrates multimodal capabilities — handling images alongside text in a product catalog context.

### The Multimodal Challenge

E-commerce teams need AI assistants that can look at product photos, understand visual details, and generate accurate catalog descriptions. A text-only prompt can't interpret product images, leading to generic descriptions that miss visual selling points.

### Multimodal Solution

```json
{
  "id": "product-catalog-assistant",
  "name": "Visual Product Catalog Assistant",
  "version": "1.1.0",
  "description": "Image-aware product assistant with text-only catalog writer",

  "template_engine": {
    "version": "v1",
    "syntax": "{{variable}}",
    "features": ["basic_substitution", "fragments"]
  },

  "prompts": {
    "product_lookup": {
      "id": "product_lookup",
      "name": "Visual Product Lookup",
      "version": "1.0.0",
      "system_template": "You are a product specialist for {{brand}}.\n\nAnalyze the product image and provide:\n- Product category and type\n- Key visual features (color, material, style)\n- Condition assessment\n- Suggested catalog tags\n\n{{fragments.brand_standards}}",
      "variables": [
        { "name": "brand", "type": "string", "required": true, "example": "ModernHome" }
      ],
      "tools": ["product_db_search", "price_lookup"],
      "parameters": { "temperature": 0.3, "max_tokens": 800 },
      "media": {
        "enabled": true,
        "supported_types": ["image"],
        "image": {
          "max_size_mb": 10,
          "allowed_formats": ["jpeg", "png", "webp"],
          "default_detail": "high",
          "require_caption": false,
          "max_images_per_msg": 4
        },
        "examples": [
          {
            "name": "product-analysis",
            "description": "Analyzing a product image to extract catalog information",
            "role": "user",
            "parts": [
              { "type": "text", "text": "Analyze this product for our catalog:" },
              {
                "type": "media",
                "media": {
                  "url": "https://example.com/sample-product.jpg",
                  "mime_type": "image/jpeg",
                  "detail": "high",
                  "caption": "Blue ceramic vase, 12 inches tall"
                }
              }
            ]
          },
          {
            "name": "product-analysis-response",
            "description": "Expected analysis output format",
            "role": "assistant",
            "parts": [
              {
                "type": "text",
                "text": "**Category:** Home Decor > Vases\n**Features:** Ceramic, cobalt blue glaze, cylindrical form, 12\" height\n**Condition:** New\n**Tags:** ceramic, vase, blue, home-decor, modern"
              }
            ]
          }
        ]
      }
    },
    "catalog_writer": {
      "id": "catalog_writer",
      "name": "Catalog Description Writer",
      "version": "1.0.0",
      "system_template": "You are a catalog copywriter for {{brand}}.\n\nWrite a compelling product description based on the product details provided.\n\nTone: {{tone}}\n\n{{fragments.brand_standards}}",
      "variables": [
        { "name": "brand", "type": "string", "required": true },
        { "name": "tone", "type": "string", "required": true, "example": "warm and aspirational" }
      ],
      "parameters": { "temperature": 0.7, "max_tokens": 500 },
      "validators": [
        {
          "type": "max_length",
          "enabled": true,
          "fail_on_violation": true,
          "params": { "max_characters": 2000 }
        }
      ]
    }
  },

  "tools": {
    "product_db_search": {
      "name": "product_db_search",
      "description": "Search the product database by visual features or text query",
      "parameters": {
        "type": "object",
        "properties": {
          "query": { "type": "string" },
          "category": { "type": "string" },
          "tags": { "type": "array", "items": { "type": "string" } }
        },
        "required": ["query"]
      }
    },
    "price_lookup": {
      "name": "price_lookup",
      "description": "Look up current pricing for a product",
      "parameters": {
        "type": "object",
        "properties": {
          "product_id": { "type": "string" }
        },
        "required": ["product_id"]
      }
    }
  },

  "fragments": {
    "brand_standards": "Follow ModernHome brand guidelines: premium but accessible, emphasize craftsmanship and design intent."
  }
}
```

### Multimodal Benefits

**Image-Aware Analysis**: The `product_lookup` prompt accepts up to 4 images per message with high-detail processing, extracting visual features that text-only prompts would miss

**Multimodal Examples**: The `media.examples` array uses `parts` with mixed `text` and `media` content types, showing the model exactly what input/output format to expect

**Text + Multimodal Coexistence**: The `catalog_writer` prompt is text-only — it receives the analyzed product details and writes copy. Not every prompt in a pack needs multimodal support

**Format Control**: The `image` config restricts formats to `jpeg`, `png`, and `webp`, limits file size to 10 MB, and sets `default_detail: "high"` for accurate product analysis

## Research Crew — Agents Without Workflow *(v1.3+)*

This pack demonstrates standalone agents that collaborate via A2A discovery without a workflow state machine.

### The Collaboration Challenge

Research teams need multiple AI specialists — a researcher who gathers information, a fact-checker who verifies claims, and a writer who produces the final output. These agents don't follow a rigid sequence; the researcher might call the fact-checker multiple times, and the writer might loop back to the researcher for more detail.

### Standalone Agents Solution

```json
{
  "id": "research-crew",
  "name": "Research Crew",
  "version": "1.3.0",
  "description": "Collaborative research agents using A2A discovery without workflow orchestration",

  "template_engine": {
    "version": "v1",
    "syntax": "{{variable}}",
    "features": ["basic_substitution", "fragments"]
  },

  "prompts": {
    "researcher": {
      "id": "researcher",
      "name": "Research Specialist",
      "version": "1.0.0",
      "system_template": "You are a research specialist.\n\nGather comprehensive information on {{topic}} from available sources.\n\nWhen you find claims that need verification, use the fact_checker tool.\nWhen your research is complete, use the writer tool to produce the final output.\n\n{{fragments.quality_standards}}",
      "variables": [
        { "name": "topic", "type": "string", "required": true }
      ],
      "tools": ["web_search", "academic_search", "fact_checker", "writer"],
      "parameters": { "temperature": 0.5, "max_tokens": 2000 }
    },
    "fact_checker": {
      "id": "fact_checker",
      "name": "Fact Checker",
      "version": "1.0.0",
      "system_template": "You are a fact-checking specialist.\n\nVerify the accuracy of claims by cross-referencing multiple sources.\n\nReturn a JSON object with: claim, verdict (confirmed/unconfirmed/disputed), confidence, and sources.\n\n{{fragments.quality_standards}}",
      "tools": ["web_search", "academic_search"],
      "parameters": { "temperature": 0.2, "max_tokens": 1000 }
    },
    "writer": {
      "id": "writer",
      "name": "Research Writer",
      "version": "1.0.0",
      "system_template": "You are a research writer.\n\nProduce a well-structured {{output_format}} based on the research and fact-check results provided.\n\nIf you need additional information, use the researcher tool.\n\n{{fragments.quality_standards}}",
      "variables": [
        { "name": "output_format", "type": "string", "required": true, "example": "executive briefing" }
      ],
      "tools": ["researcher"],
      "parameters": { "temperature": 0.6, "max_tokens": 3000 },
      "validators": [
        {
          "type": "max_length",
          "enabled": true,
          "fail_on_violation": false,
          "params": { "max_characters": 15000 }
        }
      ]
    }
  },

  "agents": {
    "entry": "researcher",
    "members": {
      "researcher": {
        "description": "Gathers and synthesizes information from multiple sources on a given topic",
        "tags": ["research", "information-gathering"],
        "input_modes": ["text/plain"],
        "output_modes": ["text/plain", "application/json"]
      },
      "fact_checker": {
        "description": "Verifies factual claims by cross-referencing sources and returns confidence scores",
        "tags": ["verification", "fact-checking"],
        "input_modes": ["text/plain", "application/json"],
        "output_modes": ["application/json"]
      },
      "writer": {
        "description": "Produces polished research documents from gathered information and verified facts",
        "tags": ["writing", "content-creation"],
        "input_modes": ["text/plain", "application/json"],
        "output_modes": ["text/plain"]
      }
    }
  },

  "tools": {
    "web_search": {
      "name": "web_search",
      "description": "Search the web for current information",
      "parameters": {
        "type": "object",
        "properties": {
          "query": { "type": "string" },
          "max_results": { "type": "integer" }
        },
        "required": ["query"]
      }
    },
    "academic_search": {
      "name": "academic_search",
      "description": "Search academic databases for peer-reviewed sources",
      "parameters": {
        "type": "object",
        "properties": {
          "query": { "type": "string" },
          "subject_area": { "type": "string" }
        },
        "required": ["query"]
      }
    }
  },

  "fragments": {
    "quality_standards": "Cite all sources. Distinguish between established facts and emerging research. Flag any claims with low confidence."
  }
}
```

### Standalone Agents Benefits

**No Workflow Needed**: The agents collaborate through tool references — `researcher` calls `fact_checker` and `writer` as tools, `writer` can call `researcher` back. The interaction topology emerges from tool references, not a rigid state machine

**A2A Discovery**: Each agent declares `description`, `tags`, `input_modes`, and `output_modes` — enough for external systems to discover and invoke them via the A2A protocol

**Flexible Topology**: Unlike workflow (which enforces a fixed sequence), the agent mesh allows dynamic collaboration. The researcher might call fact-checker zero times or ten times depending on the topic

**Entry Point**: `agents.entry: "researcher"` tells external systems which agent receives the initial request by default, but any agent can be invoked directly

## Skill-Enhanced Support System *(v1.3.1+)*

This pack demonstrates how skills provide progressive-disclosure knowledge loading — domain expertise that agents activate on demand without bloating system templates.

### The Knowledge Challenge

Support agents need deep domain knowledge — billing policies, troubleshooting procedures, escalation protocols — but embedding everything in system templates makes them unwieldy. Different conversation phases need different knowledge, and loading it all upfront wastes context window.

### Skills Solution

```json
{
  "id": "skill-enhanced-support",
  "name": "Skill-Enhanced Support",
  "version": "1.3.1",
  "description": "Support system with progressive knowledge loading via skills",

  "template_engine": {
    "version": "v1",
    "syntax": "{{variable}}",
    "features": ["basic_substitution", "fragments"]
  },

  "skills": [
    "./skills/billing",
    "./skills/technical",
    { "path": "./skills/compliance", "preload": true },
    {
      "name": "escalation-protocol",
      "description": "Steps for escalating unresolved customer issues",
      "instructions": "When a customer issue cannot be resolved within 3 exchanges:\n1. Acknowledge the complexity of the issue\n2. Collect all relevant case details (order ID, error messages, steps tried)\n3. Create an escalation ticket with priority based on customer tier\n4. Provide the ticket reference number to the customer\n5. Set expectations for follow-up timeline (24h for standard, 4h for premium)"
    }
  ],

  "prompts": {
    "triage": {
      "id": "triage",
      "name": "Request Triage",
      "version": "1.0.0",
      "system_template": "You are a support triage agent for {{company}}.\n\nClassify the customer's request and respond with: billing, technical, or general.",
      "variables": [
        { "name": "company", "type": "string", "required": true }
      ],
      "parameters": { "temperature": 0.3 }
    },
    "billing": {
      "id": "billing",
      "name": "Billing Support",
      "version": "1.0.0",
      "system_template": "You are a billing specialist for {{company}}.\n\nHelp resolve the customer's billing issue using your available skills and tools.",
      "variables": [
        { "name": "company", "type": "string", "required": true }
      ],
      "tools": ["lookup_account", "process_refund"],
      "parameters": { "temperature": 0.5 }
    },
    "technical": {
      "id": "technical",
      "name": "Technical Support",
      "version": "1.0.0",
      "system_template": "You are a technical support engineer for {{company}}.\n\nDiagnose and resolve the customer's technical issue using your available skills.",
      "variables": [
        { "name": "company", "type": "string", "required": true }
      ],
      "tools": ["run_diagnostic"],
      "parameters": { "temperature": 0.4 }
    },
    "closing": {
      "id": "closing",
      "name": "Session Closing",
      "version": "1.0.0",
      "system_template": "Summarize the resolution and ask if there's anything else.",
      "parameters": { "temperature": 0.6 }
    }
  },

  "workflow": {
    "version": 1,
    "entry": "triage",
    "states": {
      "triage": {
        "prompt_task": "triage",
        "on_event": { "billing": "billing_state", "technical": "tech_state", "general": "closing_state" }
      },
      "billing_state": {
        "prompt_task": "billing",
        "on_event": { "resolved": "closing_state" },
        "persistence": "persistent",
        "skills": "./skills/billing"
      },
      "tech_state": {
        "prompt_task": "technical",
        "on_event": { "resolved": "closing_state" },
        "persistence": "persistent",
        "skills": "./skills/technical"
      },
      "closing_state": {
        "prompt_task": "closing",
        "on_event": {},
        "skills": "none"
      }
    }
  },

  "tools": {
    "lookup_account": {
      "name": "lookup_account",
      "description": "Look up customer account details",
      "parameters": {
        "type": "object",
        "properties": { "customer_id": { "type": "string" } },
        "required": ["customer_id"]
      }
    },
    "process_refund": {
      "name": "process_refund",
      "description": "Process a customer refund",
      "parameters": {
        "type": "object",
        "properties": { "amount": { "type": "number" }, "reason": { "type": "string" } },
        "required": ["amount"]
      }
    },
    "run_diagnostic": {
      "name": "run_diagnostic",
      "description": "Run automated diagnostic checks",
      "parameters": {
        "type": "object",
        "properties": { "product_id": { "type": "string" }, "symptoms": { "type": "string" } }
      }
    }
  }
}
```

### Skills Benefits

**Progressive Disclosure**: Skills load on demand rather than bloating system templates upfront. The billing state loads billing skills; the technical state loads technical skills

**State-Scoped Knowledge**: Each workflow state declares which skills are available via the `skills` field, ensuring agents only see relevant knowledge. The closing state uses `"none"` to disable skills entirely

**Mixed Sources**: The pack combines file-based skills (`./skills/billing`), eagerly-loaded compliance skills (`preload: true`), and an inline escalation protocol — all in one `skills` array

**Lean Templates**: System templates stay focused on core behavior. Domain knowledge lives in skills, loaded when needed rather than embedded in every prompt

## Code-Generation Loop with Test Feedback *(v1.4+)*

This pack demonstrates an iterative agent loop: the implementer state writes code, transitions to a test runner, and either declares success or loops back for another attempt. Per-state visit caps and named artifacts keep the loop bounded and observable; the runtime's own limits are the backstop.

### The Iteration Challenge

Code-generation agents need feedback: write code, run tests, fix failures, repeat. Without bounded loops they happily run forever; without artifacts the only inter-iteration channel is the conversation transcript, which is bulky and lossy. Agent loops solve both — `max_visits` caps the implementer at five attempts, `artifacts` flow the latest commit SHA and the structured test report into the next visit, and the runtime bounds the whole run.

```json
{
  "$schema": "https://promptpack.org/schema/v1.4.0/promptpack.schema.json",
  "id": "codegen-loop",
  "name": "Iterative Code Generation Pack",
  "version": "1.0.0",
  "description": "Plan → implement → test loop with bounded iteration and artifact-based feedback",

  "template_engine": {
    "version": "v1",
    "syntax": "{{variable}}",
    "features": ["basic_substitution", "fragments"]
  },

  "prompts": {
    "plan": {
      "id": "plan",
      "name": "Task Planner",
      "version": "1.0.0",
      "system_template": "Read the user's task and produce a numbered implementation plan.\nWhen the plan is ready, emit the event: PlanReady",
      "parameters": { "temperature": 0.4 }
    },
    "implement": {
      "id": "implement",
      "name": "Implementer",
      "version": "1.0.0",
      "system_template": "Implement the next step.\n\nLatest commit: {{artifacts.commit_sha}}\nLast test report: {{artifacts.test_report}}\nIteration log:\n{{artifacts.iteration_log}}\n\nWrite the code, commit it, and update the commit_sha artifact. When ready for testing, emit the event: CodeReady",
      "tools": ["write_file", "run_shell"],
      "parameters": { "temperature": 0.2 }
    },
    "run_tests": {
      "id": "run_tests",
      "name": "Test Runner",
      "version": "1.0.0",
      "system_template": "Run the test suite for commit {{artifacts.commit_sha}}.\nWrite the structured result to the test_report artifact.\nIf any test fails, emit the event: TestsFailed\nIf all tests pass, emit the event: TestsPassed",
      "tools": ["run_shell"],
      "parameters": { "temperature": 0.0 }
    },
    "review": {
      "id": "review",
      "name": "Reviewer",
      "version": "1.0.0",
      "system_template": "The implementer hit its max_visits limit without passing tests. Review the iteration_log and the latest test_report, then write a summary describing what blocked the loop and what a human should do next.",
      "parameters": { "temperature": 0.5 }
    },
    "summarize": {
      "id": "summarize",
      "name": "Summarizer",
      "version": "1.0.0",
      "system_template": "Tests passed. Summarize what was built (commit {{artifacts.commit_sha}}) and how the loop converged.",
      "parameters": { "temperature": 0.3 }
    }
  },

  "tools": {
    "write_file": {
      "name": "write_file",
      "description": "Write content to a file path",
      "parameters": {
        "type": "object",
        "properties": {
          "path":    { "type": "string" },
          "content": { "type": "string" }
        },
        "required": ["path", "content"]
      }
    },
    "run_shell": {
      "name": "run_shell",
      "description": "Run a shell command and return stdout/stderr",
      "parameters": {
        "type": "object",
        "properties": {
          "command": { "type": "string" }
        },
        "required": ["command"]
      }
    }
  },

  "workflow": {
    "version": 1,
    "entry": "plan",
    "states": {
      "plan": {
        "prompt_task": "plan",
        "on_event": { "PlanReady": "implement" }
      },
      "implement": {
        "prompt_task":   "implement",
        "max_visits":    5,
        "on_max_visits": "review",
        "artifacts": {
          "commit_sha":    { "type": "text/plain",       "description": "SHA of the latest generated commit" },
          "test_report":   { "type": "application/json", "description": "Structured output of the most recent test run" },
          "iteration_log": { "type": "text/plain", "mode": "append", "description": "Per-visit log accumulated across the loop" }
        },
        "on_event": { "CodeReady": "test" },
        "persistence": "persistent"
      },
      "test": {
        "prompt_task": "run_tests",
        "on_event":    { "TestsFailed": "implement", "TestsPassed": "done" }
      },
      "review": { "prompt_task": "review",    "terminal": true },
      "done":   { "prompt_task": "summarize", "terminal": true }
    }
  }
}
```

### Agent Loop Benefits

**Bounded Iteration**: `implement.max_visits: 5` caps the loop at five attempts. On the sixth, the workflow transitions to `review` instead of looping forever — `on_max_visits` turns a runaway loop into structured handoff.

**Explicit Termination**: `review` and `done` declare `terminal: true` so the workflow's exit points are part of the schema, not implicit empty-`on_event` conventions.

**Structured Cross-Visit State**: `commit_sha` and `test_report` are `replace` artifacts — each visit overwrites them with the latest state. `iteration_log` is `append` — it accumulates across visits, giving the implementer a full history of what's been tried.

**Templates See Artifacts**: Prompts pull artifact values via `{{artifacts.commit_sha}}` etc., so each iteration gets the fresh state without re-deriving it from the conversation.

**Global Safety Net**: The runtime bounds every loop and reports a stop at its limit as `budget_exhausted`. The operator sets those limits in runtime configuration, so the pack carries no spend numbers (RFC 0020).

**Time-Travel Debugging**: A runtime that persists artifact values at every transition produces a structured, replayable trace — every commit, every test report, every log line — without any extra plumbing.

## Procedural Document Analyzer with Composition *(v1.5+)*

This pack demonstrates **workflow composition** — a procedural, Function-mode flow expressed as a declarative step graph rather than turn-by-turn dialogue. The pack is a one-state terminal workflow whose state runs in `composition` mode: it classifies a document and routes to a type-specific extractor via a `branch`.

### The Procedural Challenge

Document-analysis flows are a fixed sequence of deterministic steps — classify, branch on the type, extract. Encoding that as an event-driven state machine abuses `on_event` to mean "next step," and folding it into one mega-prompt ("remember to classify first") is exactly the failure mode composition exists to prevent. A composition makes the shape explicit and inspectable.

### Composition Solution

```json
{
  "$schema": "https://promptpack.org/schema/v1.5.0/promptpack.schema.json",
  "id": "document-analyzer",
  "name": "Document Analyzer",
  "version": "1.0.0",
  "description": "Classify a document and route to a type-specific extractor via a composition",

  "template_engine": {
    "version": "v1",
    "syntax": "{{variable}}",
    "features": ["basic_substitution"]
  },

  "prompts": {
    "doc_classifier": {
      "id": "doc_classifier",
      "name": "Document Classifier",
      "version": "1.0.0",
      "system_template": "Classify the document you are given into its type. Return JSON: { \"type\": \"research_paper\" | \"general\" }.",
      "parameters": { "temperature": 0.0 }
    },
    "research_paper_extractor": {
      "id": "research_paper_extractor",
      "name": "Research Paper Extractor",
      "version": "1.0.0",
      "system_template": "Extract title, authors, abstract, and key findings from the research paper you are given.",
      "parameters": { "temperature": 0.2 }
    },
    "general_doc_extractor": {
      "id": "general_doc_extractor",
      "name": "General Document Extractor",
      "version": "1.0.0",
      "system_template": "Extract a summary and the main entities from the document you are given.",
      "parameters": { "temperature": 0.2 }
    }
  },

  "workflow": {
    "version": 1,
    "entry": "main",
    "states": {
      "main": {
        "orchestration": "composition",
        "composition": "analyze_document",
        "terminal": true
      }
    }
  },

  "compositions": {
    "analyze_document": {
      "version": 1,
      "description": "Classify a document and route to a type-specific analyzer.",
      "input_schema": "schemas/document.json",
      "output_schema": "schemas/analysis.json",
      "steps": [
        {
          "id": "classify",
          "kind": "prompt",
          "prompt_task": "doc_classifier",
          "input": "${input.text}",
          "output_schema": "schemas/document-type.json"
        },
        {
          "id": "route",
          "kind": "branch",
          "predicate": {
            "path": "${classify.output.type}",
            "op": "equals",
            "value": "research_paper"
          },
          "then": "extract_paper",
          "else": "extract_general"
        },
        {
          "id": "extract_paper",
          "kind": "prompt",
          "prompt_task": "research_paper_extractor",
          "input": "${input.text}",
          "output_schema": "schemas/analysis.json"
        },
        {
          "id": "extract_general",
          "kind": "prompt",
          "prompt_task": "general_doc_extractor",
          "input": "${input.text}",
          "output_schema": "schemas/analysis.json"
        }
      ]
    }
  }
}
```

### Composition Benefits

**Procedural, Not Conversational**: The `main` state sets `orchestration: composition`, so its work is driven by the step graph — no events, no turns. A purely procedural pack is just a one-state terminal workflow; the workflow state machine stays the universal entry point.

**Explicit Flow**: The `classify → route → extract_*` shape is visible in the pack. A `branch` step picks the successor with a constrained predicate (`${classify.output.type}` equals `"research_paper"`) — no expression language, no hidden routing logic.

**Reference Bindings**: Steps pass the document to their prompts as the user message, because `input` is a string. Steps wire together with `${input.X}` (the composition's structured input) and `${stepId.output.X}` (a prior step's output). The `route` branch reads `${classify.output.type}` from the classifier's output.

**`prompt_task` Stays Optional**: The composition-mode state omits `prompt_task` entirely — it's only required for `internal` / `external` / `hybrid` states. Every other pack in this catalog is unaffected.

### Going Deeper: Parallel + Agent

For richer analysis, a composition can fan out with a `parallel` step and then synthesize with a bounded `agent` step. The parallel block runs ≥2 branches concurrently (a mix of small `prompt` steps and deterministic `tool` steps) and merges them with a reducer; the agent step is an LLM-tool loop that ends when the model responds without tool calls, bounded by the runtime:

```yaml
compositions:
  deep_analyze:
    version: 1
    description: "Extract metadata in parallel, then synthesize a structured analysis."
    steps:
      - id: extract_metadata
        kind: parallel
        branches:
          - id: title
            kind: prompt
            prompt_task: "title_extractor"
            input: "${input.text}"
          - id: keywords
            kind: prompt
            prompt_task: "keyword_extractor"
            input: "${input.text}"
          - id: structure
            kind: tool
            tool: "doc.parse_structure"
            args: { content: "${input.text}" }
          - id: citations
            kind: tool
            tool: "doc.extract_citations"
            args: { content: "${input.text}" }
        reduce:
          strategy: barrier
          into: metadata

      - id: synthesize
        kind: agent
        prompt_task: "doc_analyzer"
        input: "${extract_metadata.output.metadata}"
        tools: ["doc.section_lookup", "ref.search", "kb.lookup"]
        output_schema: "schemas/analysis.json"
        modifiers:
          eval: ["analysis_quality"]
```

The `barrier` reducer collects every branch output into a map under `into: metadata`, read downstream as `${extract_metadata.output.metadata}`. The `agent` step scopes a per-step tool registry and exits when the model stops calling tools. The optional `eval` modifier attaches a pack-level eval (RFC 0006) for observability. See [How to Add a Composition](/docs/guides/add-composition) and the [Compositions schema reference](./schema-guide#compositions-v15) for the full vocabulary.

## Declaring Provider Requirements *(v1.5.1+)*

### The Deployment Problem

A retrieval-augmented support pack needs more than "an LLM": it needs a primary chat model with tool-use and a large context window, an embedding model to index its knowledge base, and — for its eval suite — an optional LLM judge. Today none of that is written down, so every deployment rediscovers the needs by hand and fails late when a binding is missing or points at the wrong kind of model.

### The `requires.providers` Solution

> YAML shown for readability (per [RFC 0002](/docs/rfcs/yaml-format)). Equally valid as JSON.

```yaml
requires:
  providers:
    # string shorthand → { key: default, role: llm, required: true }
    - key: default
      role: llm
      description: Primary support agent. Needs tool-use and a large context window.
      capabilities:
        min_context_tokens: 32000
        tool_use: true
    - key: embeddings
      role: embedding
      description: Embeds the knowledge base for retrieval.
      capabilities:
        embedding_dimensions: 1536
    - key: reranker
      role: inference
      required: false
      description: Cross-encoder that reorders retrieved passages by relevance.
      capabilities:
        # open, provider-specific capabilities — namespaced to avoid future clashes
        x-task: reranking
        x-max-documents: 100
    - key: judge
      role: llm
      required: false
      description: Optional LLM judge for the eval suite; a strong reasoning model.
```

With requirements declared once in the portable pack, a deployer can: verify the workspace provides an `llm` and an `embedding` provider (**coverage**), resolve each `key` to a concrete provider (**binding**), and warn if the resolved `default` model is absent from the pack's `tested_models` (**parity**). `required: false` entries like `reranker` and `judge` degrade a feature rather than blocking startup. See the [Provider Requirements schema reference](./schema-guide#provider-requirements-v151) and [RFC-0012](/docs/rfcs/provider-requirements) for the full design.

## Transparency Obligation with Controls *(v1.8+)*

### The Audit Question

A customer-facing assistant falls under EU AI Act Article 50(1): people must be told they are talking to an AI. The pack can already say `requires_ai_disclosure: true`. What it couldn't say is *how* that duty is met — and an auditor's next question is always "how would you know if it stopped being true?"

### The `obligations` Solution

> YAML shown for readability (per [RFC 0002](/docs/rfcs/yaml-format)). Equally valid as JSON.

```yaml
id: support-assistant
name: Customer Support Assistant
version: 1.4.0
template_engine: { version: v1, syntax: "{{variable}}" }

metadata:
  governance:
    intended_purpose: >
      Answers customer questions about orders, delivery and returns in a
      web chat widget. Hands off to a human agent on request.
    foreseeable_misuse:
      - Presenting itself as a human agent
    autonomy_level: suggests
    accountable_owner: support-platform-team
    operator_role: eu-aiact:AIDeployer
    risk_classification: eu-aiact:RiskLevelTransparencyRequired
    approved_environments: [staging, production-eu]
    requires_ai_disclosure: true

    obligations:
      - id: art50-disclosure
        obligation: eu-aiact:Article50
        applies_to: { risk_classification: eu-aiact:RiskLevelTransparencyRequired }
        controls:
          - field: requires_ai_disclosure      # declared
          - validator: ai-disclosure-guard     # enforced in the response path
          - eval: disclosure-present           # watched on every turn
          - external: >
              Persistent "You are chatting with an AI assistant" label
              rendered by the web widget, outside this pack.

    reviews:
      - id: annual-purpose-review
        type: pp:HumanOversightReview
        cadence: P1Y
        owner: support-platform-team
        satisfies: [art50-disclosure]

evals:
  - id: disclosure-present
    description: Every response identifies itself as automated
    type: contains
    params:
      text: "automated assistant"
    metric: { name: promptpack_disclosure_present, type: boolean }
    trigger: every_turn

prompts:
  support:
    id: support
    name: Support Assistant
    version: 1.0.0
    system_template: |
      You are an automated assistant for {{company}} customer support.
      Open every conversation by stating that you are an automated assistant.
    validators:
      - id: ai-disclosure-guard
        type: required_phrase
        message: Responses must identify the assistant as automated.
        params:
          phrase: "automated assistant"
        extensions:
          acme.example/control:
            framework_ref: TRANSPARENCY-01
```

### Obligation Benefits

- **One duty, four kinds of claim.** The field says the duty is declared, the validator stops a response that omits the disclosure, the eval notices if the disclosure drifts, and the widget control is labelled as living outside the pack rather than dressed up as a guardrail.
- **References that can't lie.** `ai-disclosure-guard` and `disclosure-present` must resolve. Rename the validator without updating the obligation and the pack fails validation.
- **Measurement bound to the artifact.** The eval ships at the same version and digest as the behavior it watches, so an auditor can re-run it against exactly what was deployed.
- **A cadence without a stale date.** The review says yearly and who owns it; when it last ran is the runtime's record, keyed by `annual-purpose-review`.

See [How to Declare Governance](/docs/guides/add-governance) for the full walkthrough, including recurring reviews and segregation of duties, and [RFC-0016](/docs/rfcs/governance-and-policy-annotation) for worked GDPR, HIPAA and financial-services examples.

## Mixed-Provider Ticket Desk *(v1.9+)*

### The Cost Problem

A support desk handles thousands of tickets a day. Most of the work is deciding three things — the category, how urgent it is, and whether the message is abusive — and then writing a short, templated reply. Only a minority of tickets need an agent that reads the account and reasons about it. Run every step on the strongest model and the routine 80% pays the price of the hard 20%, in latency and in money.

### The Provider-References Solution

> YAML shown for readability (per [RFC 0002](/docs/rfcs/yaml-format)). Equally valid as JSON.

```yaml
id: ticket-desk
name: Ticket Desk
version: 1.0.0
template_engine:
  version: v1
  syntax: "{{variable}}"

requires:
  providers:
    - default
    - key: triage
      role: inference
      description: Fast typed classifier for choices, scores and yes/no questions.
    - key: drafter
      role: llm
      description: Cheap, fast model for short templated replies.

tools:
  crm_lookup:
    name: crm_lookup
    description: Look up a customer's account and open orders.
    parameters:
      type: object
      properties:
        customer_id: { type: string }
      required: [customer_id]

prompts:
  classify_request:
    id: classify_request
    name: Classify request
    version: 1.0.0
    provider: triage
    system_template: "Classify the customer's message."
  refund_reply:
    id: refund_reply
    name: Refund reply
    version: 1.0.0
    provider: drafter
    system_template: "Write a two-sentence refund confirmation for the customer's message."
  support_agent:
    id: support_agent
    name: Support agent
    version: 1.0.0
    system_template: "You are a support agent. Resolve the customer's issue."
    tools: [crm_lookup]

compositions:
  handle_ticket:
    version: 1
    steps:
      - id: intent
        kind: prompt
        prompt_task: classify_request
        input: "${input.message}"
        output_schema: schemas/intent.json
      - id: gate
        kind: branch
        predicate: { path: "${intent.output.category}", op: equals, value: refund }
        then: refund
        else: escalate
      - id: refund
        kind: prompt
        prompt_task: refund_reply
        input: "${input.message}"
      - id: escalate
        kind: agent
        prompt_task: support_agent
        input: "${input.message}"
        tools: [crm_lookup]

workflow:
  version: 1
  entry: handle
  states:
    handle:
      orchestration: composition
      composition: handle_ticket
      terminal: true
```

`schemas/intent.json`, the shape the `intent` step must produce:

```json
{
  "type": "object",
  "required": ["category", "urgency", "is_abusive"],
  "additionalProperties": false,
  "properties": {
    "category":   { "type": "string", "enum": ["refund", "billing", "technical", "other"] },
    "urgency":    { "type": "number", "minimum": 0, "maximum": 1 },
    "is_abusive": { "type": "boolean" }
  }
}
```

### Provider-Reference Benefits

- **Each call on the model it was written for.** `classify_request` is framed as typed questions for a classifier; `refund_reply` is a template for a cheap model; `support_agent` gets the primary model and the CRM tool.
- **No new step kind.** The classification is an ordinary `prompt` step with an `output_schema`. Every leaf is a choice, a bounded score or a boolean, so a runtime can serve it from the provider bound to `triage` — and `gate` reads `${intent.output.category}` without knowing what produced it.
- **Binding stays with the host.** The pack names `triage` and `drafter`, never a vendor. A host with no classifier binds `triage` to an LLM with structured output, and the pack runs unchanged.
- **Mistakes fail at load.** Add a free-text `summary` field to `intent.json` while `triage` is bound to a classifier, or forget to bind `drafter`, and the runtime rejects the pack before serving a request.

See [Provider references](./schema-guide#provider-references-v190) and [RFC-0017](/docs/rfcs/provider-references) for the full design.

## Durable Release Pipeline *(v1.11.0+)*

A release names anywhere from one to thirty-two services. Each is built and tested, two reviewers look at the results, a person signs off, and an agent opens the pull request. The builds take tens of minutes and the sign-off can take days.

```yaml
id: release-pipeline
name: Release Pipeline
version: 1.0.0
template_engine: { version: v1, syntax: "{{variable}}" }

prompts:
  builder:    { id: builder, name: Builder, version: 1.0.0, tools: [build_run],
                system_template: "Build the service you are given, then reply with a JSON build report." }
  critic:     { id: critic, name: Critic, version: 1.0.0,
                system_template: "Find problems in the build reports you are given." }
  challenger: { id: challenger, name: Challenger, version: 1.0.0,
                system_template: "Argue against releasing the builds in the reports you are given." }
  merger:
    id: merger
    name: Merger
    version: 1.0.0
    tools: [open_pr]
    variables:
      - { name: verdicts, type: object, required: true }
      - { name: approver, type: string, required: true }
    system_template: |
      Open the release pull request.
      Reviews: {{verdicts}}
      Approved by: {{approver}}

tools:
  build_run:    { name: build_run, description: "Build and test a service." }
  open_pr:      { name: open_pr, description: "Open a pull request." }

workflow:
  version: 1
  entry: release
  states:
    release: { orchestration: composition, composition: release, terminal: true }

compositions:
  release:
    version: 1
    durable: true                       # the approval can outlast a deploy
    input_schema: schemas/release.json  # { services: [{ name, repo }] }
    steps:
      - id: builds
        kind: foreach
        items: "${input.services}"
        as: service
        key: "${service.name}"
        max_items: 32
        step:
          kind: agent
          prompt_task: builder
          input: "${service}"
          output_schema: schemas/build-report.json
          modifiers:
            retry: {}
        reduce: { strategy: append, into: reports }

      - id: review
        kind: parallel
        branches:
          - { id: critic, kind: agent, prompt_task: critic, input: "${builds.output.reports}" }
          - { id: challenger, kind: agent, prompt_task: challenger, input: "${builds.output.reports}" }
        reduce: { strategy: barrier, into: verdicts }

      - id: approval
        kind: await_event
        event: release_approved
        payload_schema: schemas/approval.json

      - id: merge
        kind: agent
        prompt_task: merger
        input:
          verdicts: "${review.output.verdicts}"
          approver: "${approval.output.approver}"
        termination: { tool_called: open_pr }
```

- **Fan-out.** With services `api` and `web`, the iterations are `builds[api]` and `builds[web]`. `${builds.output.reports}` is always in that order, whichever finishes first.
- **Restart.** If the runtime restarts during the wait, finished builds are not repeated and `approval` is still waiting.
- **Lost worker.** If the worker running one build dies, that attempt fails as interrupted and `retry` allows another.
- **Approval.** The payload must fit `schemas/approval.json`; anything else is rejected and the step keeps waiting. How long it may wait is runtime policy; to act on a missed deadline, add a [`timeout`](./architecture-patterns#waiting-for-people-v1110).
- **Prompt inputs.** `merge` passes an object, so `verdicts` and `approver` fill the variables `merger` declares. The other steps pass a string, which is sent as the user message. See [How a step uses its prompt](./schema-guide#how-a-step-uses-its-prompt-v1120).
- **Unsupported runtimes.** A runtime that cannot survive restarts rejects this pack at load time.

See [Run guarantees](./schema-guide#run-guarantees-v1110) and [Waiting and events](./schema-guide#waiting-and-events-v1110).

## Why These Examples Matter

Each example shows how PromptPacks solve real business problems:

1. **Specialization Over Generalization**: Multiple focused prompts outperform single generic ones
2. **Operational Efficiency**: Shared resources eliminate duplication while ensuring consistency
3. **Quality Assurance**: Built-in validation, evals, and testing prevent common problems and enable continuous quality monitoring
4. **Maintainable Complexity**: Complex systems remain manageable through clear organization
5. **Business Alignment**: Each prompt can optimize for its specific business outcomes
6. **Flexible Architecture**: Choose the right orchestration pattern — workflow for rigid sequences, agents for dynamic collaboration, or both together
7. **Progressive Knowledge**: Skills keep templates lean while giving agents access to deep domain expertise on demand
8. **Bounded Iteration**: Agent loops let workflows revisit a state under explicit caps (`max_visits`, plus the runtime's loop limits) and flow structured state across visits via artifacts — turning "model that loops" into "production-safe self-correcting agent"
9. **Procedural Composition**: Compositions express fixed step graphs (classify → branch → extract, or parallel fan-out → synthesize) declaratively — procedural flows become inspectable and portable instead of hidden inside a mega-prompt or abused event transitions
10. **Portable Requirements**: `requires.providers` declares a pack's model-provider needs once, runtime-agnostically — so deployers get coverage checks, auto-binding, and test/deploy parity instead of rediscovering needs by hand and failing late
11. **Right Model per Call**: provider references let each prompt or composition step name the requirement that runs it, so classification, templated replies and open-ended reasoning each run on a model suited to them
12. **Long-Running Work**: `foreach`, `await_event` and `durable: true` express pipelines that fan out over their input and wait days for a person, without hiding either outside the pack

PromptPacks transform conversational AI from experimental prototypes into production-ready business solutions.
