
import json
from groq_client import client


def review_resume(resume_text, job_description):

    prompt = f"""
You are an expert technical recruiter.

Analyze the candidate's resume ONLY against the supplied job description.

RESUME:
{resume_text}

JOB DESCRIPTION:
{job_description}

Classify requirements into:

1. matching_skills:
Requirements clearly demonstrated through concrete evidence.

2. partial_skills:
Requirements with some related knowledge, exposure,
foundational experience, or incomplete evidence.

3. missing_skills:
Requirements with no supporting evidence in the resume.

IMPORTANT RULES:

- Never invent candidate experience or job requirements.
- Every requirement must appear in exactly one skill category.
- Never duplicate a requirement across categories.
- A skill listed only in the technical skills section
  should generally be classified as PARTIAL.
- Skills described as basic knowledge, fundamentals,
  exposure, or learning should generally be PARTIAL.
- If there is no related evidence, classify as MISSING.
- Projects count as evidence, but distinguish them
  from professional experience.
- Never recommend falsely claiming a skill.
- Recommendations must address partial or missing requirements.

Return ONLY a valid JSON object.
Do not use Markdown or code fences.

The JSON MUST contain all seven keys below.
Do not omit any key, even if its value is an empty array.

Use exactly this structure:

{{
    "overall_assessment": "Brief assessment",
    "matching_skills": [],
    "partial_skills": [],
    "missing_skills": [],
    "relevant_experience": [],
    "areas_for_improvement": [],
    "recommendations": []
}}

All array values must be strings.

For relevant_experience, mention only concrete experience
from the resume relevant to the job description.

For areas_for_improvement, mention relevant partial
or missing requirements.

For recommendations, provide practical and honest actions
to improve the candidate's evidence for the role.
"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-20b",

        messages=[
            {
                "role": "system",
                "content": (
                    "You are an expert technical recruiter. "
                    "Be accurate, objective, and strictly grounded "
                    "in the supplied resume and job description. "
                    "Always return valid JSON with every requested key."
                )
            },
            {
                "role": "user",
                "content": prompt
            }
        ],

        reasoning_format="hidden",
        reasoning_effort="low",

        response_format={
            "type": "json_object"
        },

        max_completion_tokens=6000
    )

    choice = response.choices[0]

    if choice.finish_reason == "length":
        raise ValueError(
            "AI response was truncated. Please try again."
        )

    result = choice.message.content

    if not result:
        raise ValueError("AI returned an empty response.")

    try:
        review = json.loads(result)
    except json.JSONDecodeError as error:
        raise ValueError(
            "AI returned invalid JSON. Please try again."
        ) from error

    # Ensure all expected fields exist.
    expected_fields = [
        "overall_assessment",
        "matching_skills",
        "partial_skills",
        "missing_skills",
        "relevant_experience",
        "areas_for_improvement",
        "recommendations"
    ]

    for field in expected_fields:
        if field not in review:
            review[field] = (
                "" if field == "overall_assessment" else []
            )

    # Validate response types.
    if not isinstance(review["overall_assessment"], str):
        review["overall_assessment"] = str(
            review["overall_assessment"]
        )

    for field in expected_fields[1:]:
        if not isinstance(review[field], list):
            review[field] = []

        review[field] = [
            str(item) for item in review[field]
        ]

    return review

