import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Mock Menu Data (Based on Callisto's actual menu)
  const menuData = {
    categories: [
      {
        name: "Indian & Kebabs",
        items: [
          { id: 1, name: "Chicken Boti Kabab", description: "Succulent pieces of chicken marinated in traditional spices and grilled to perfection.", price: "250 tk", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800" },
          { id: 2, name: "Paneer Makhni", description: "Cubes of fresh cottage cheese cooked in a rich, creamy tomato-based gravy.", price: "360 tk", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=800" },
          { id: 3, name: "Indian Butter Naan", description: "Soft, leavened flatbread brushed with melted butter.", price: "45 tk", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800" },
          { id: 4, name: "Tikka Curry Masala", description: "Grilled chicken tikka pieces simmered in a spicy and aromatic masala sauce.", price: "250 tk", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&q=80&w=800" }
        ]
      },
      {
        name: "Fast Food & Continental",
        items: [
          { id: 5, name: "BBQ Mexican Pasta", description: "Fusilli pasta tossed in a smoky BBQ sauce with Mexican-style grilled chicken and peppers.", price: "250 tk", image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=800" },
          { id: 6, name: "Double Decker Burger", description: "Two juicy beef patties stacked with cheese, lettuce, and our signature sauce.", price: "230 tk", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800" },
          { id: 7, name: "Potato Wedges", description: "Crispy, golden-brown potato wedges seasoned with herbs.", price: "70 tk", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800" },
          { id: 8, name: "Mexican Oven Baked Pasta", description: "Creamy pasta baked with a blend of cheeses and Mexican spices.", price: "200 tk", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800" }
        ]
      },
      {
        name: "Set Menus",
        items: [
          { id: 9, name: "Set Menu 35", description: "Potato Wedges, Chicken Wedges, Pop Chicken (8pcs each).", price: "250 tk", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800" },
          { id: 10, name: "Set Menu 43", description: "Fried rice, Beef curry, Mounted egg, Green salad.", price: "320 tk", image: "https://images.unsplash.com/photo-1512058560366-cd2427ff5a6c?auto=format&fit=crop&q=80&w=800" },
          { id: 11, name: "Set Menu 36", description: "Thai Soup, Wonthon, Tanduri Chicken, Green Salad.", price: "270 tk", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800" }
        ]
      }
    ]
  };

  app.get("/api/menu", (req, res) => {
    res.json(menuData);
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
