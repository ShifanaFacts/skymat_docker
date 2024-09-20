export  async function POST(req, res) {
    //   const { containerId, loginId, categoryId, itemsPerPage, pageNumber, strSearchText } = req.body;
  
      const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
      const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
  
      try {
        const response = await fetch(feAPI_opensection, {
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify( req.body),
        });
  
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
  
        const data = await response.json();
        return res.status(200).json(data);
      } catch (error) {
        console.error("Error fetching products:", error);
        return res.status(500).json({ error: "Error fetching products." });
      }

  }
  