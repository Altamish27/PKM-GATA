from fastapi import APIRouter, HTTPException
from app.models.menu_models import MenuPlanRequest, MenuPlanResponse
from app.services.menu_service import menu_planner_service
import logging

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["Menu Planning"])


@router.post("/menu-plan", response_model=MenuPlanResponse)
async def generate_menu_plan(request: MenuPlanRequest):
    """
    Generate menu plan MPASI berdasarkan profil anak
    
    **Input:**
    - user_profile: Profil anak (umur, BB, TB, jenis kelamin, alergi, dll)
    - jumlah_hari: Jumlah hari menu yang diinginkan (1-7 hari)
    - preferensi_tambahan: Preferensi atau catatan tambahan (optional)
    
    **Output:**
    - Menu plan lengkap untuk pagi, selingan pagi, siang, selingan sore, dan malam
    - Kebutuhan gizi harian
    - Rekomendasi umum dari AI
    """
    try:
        logger.info("📨 Menerima request untuk generate menu plan")
        logger.info(f"   Profil: umur={request.user_profile.umur_bulan}bln, BB={request.user_profile.berat_badan}kg")
        
        response = menu_planner_service.generate_menu_plan(request)
        
        logger.info("✅ Request berhasil diproses, mengirim response")
        return response
        
    except Exception as e:
        logger.error(f"❌ Error processing request: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Error generating menu plan: {str(e)}")


@router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "MPASI Menu Planner API",
        "version": "1.0.0"
    }
