from typing import List, Optional
from pydantic import BaseModel, Field

class Clause(BaseModel):
    title: str = Field(description="Short, descriptive title of the clause (e.g. 'Force Majeure', 'Liquidated Damages')")
    text_snippet: str = Field(description="The exact text snippet from the document corresponding to this clause")
    risk_score: int = Field(description="A risk score from 1 to 100, where 100 is highly risky for the client")
    ai_note: str = Field(description="A short explanation of why this clause was given this risk score")

class RiskDimensions(BaseModel):
    financial: int = Field(description="Financial risk score from 1-100")
    operational: int = Field(description="Operational risk score from 1-100")
    legal: int = Field(description="Legal/Contractual risk score from 1-100")
    reputational: int = Field(description="Reputational risk score from 1-100")
    compliance: int = Field(description="Regulatory/Compliance risk score from 1-100")

class DocumentAnalysis(BaseModel):
    summary: str = Field(description="A high level summary of the document and its implications")
    case_strength: int = Field(description="Estimated case strength or document favorability score (1-100)")
    risk_dimensions: RiskDimensions = Field(description="Multi-dimensional risk analysis")
    clauses: List[Clause] = Field(description="List of critical or high-risk clauses extracted from the document")
