from sqlalchemy.orm import Session
from .. import models

def get_comparison_matrix(db: Session, project_id: int):
    # 1. Fetch all quotations and their items for the project
    quotations = db.query(models.Quotation).filter(models.Quotation.project_id == project_id).all()
    
    if not quotations:
        return {"suppliers": [], "items": [], "category_totals": {}}

    # 2. Extract unique item names and suppliers
    suppliers = []
    item_names_set = set() # (category, item_name)
    
    # Structure: data[category][item_name][supplier_name] = price
    matrix_data = {}

    for q in quotations:
        supplier_name = q.supplier.name
        suppliers.append(supplier_name)
        
        for item in q.items:
            cat = item.category
            name = item.item_name
            price = item.price
            
            item_names_set.add((cat, name))
            
            if cat not in matrix_data:
                matrix_data[cat] = {}
            if name not in matrix_data[cat]:
                matrix_data[cat][name] = {}
            
            matrix_data[cat][name][supplier_name] = price

    # 3. Format for frontend
    # Flatten items list
    items_list = []
    for (cat, name) in sorted(list(item_names_set)):
        item_row = {
            "category": cat,
            "item_name": name,
            "prices": {s: matrix_data[cat][name].get(s, 0) for s in suppliers}
        }
        items_list.append(item_row)

    # 4. Calculate category totals for charts
    category_totals = {}
    for s in suppliers:
        for cat in matrix_data:
            if cat not in category_totals:
                category_totals[cat] = {}
            total = sum(matrix_data[cat][name].get(s, 0) for name in matrix_data[cat])
            category_totals[cat][s] = total

    return {
        "suppliers": suppliers,
        "items": items_list,
        "category_totals": category_totals
    }
