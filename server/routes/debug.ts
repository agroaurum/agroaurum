import { RequestHandler } from "express";

export const handleDebugPing: RequestHandler = (req, res) => {
  res.json({
    success: true,
    message: "Server is responding",
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path,
    headers: req.headers,
    userAgent: req.get('User-Agent')
  });
};

export const handleDebugBody: RequestHandler = (req, res) => {
  try {
    console.log('Debug body endpoint hit');
    console.log('Content-Type:', req.headers['content-type']);
    console.log('Body:', req.body);
    console.log('Raw body type:', typeof req.body);
    console.log('Body keys:', Object.keys(req.body || {}));
    
    res.json({
      success: true,
      receivedBody: req.body,
      contentType: req.headers['content-type'],
      bodyType: typeof req.body,
      bodyKeys: Object.keys(req.body || {}),
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Debug body error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    });
  }
};

export const handleDebugLogin: RequestHandler = async (req, res) => {
  try {
    console.log('Debug login endpoint hit');
    console.log('Headers:', req.headers);
    console.log('Body:', req.body);
    
    res.json({
      success: true,
      message: "Debug login endpoint working",
      receivedCredentials: {
        username: req.body?.username || 'missing',
        passwordLength: req.body?.password?.length || 0
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Debug login error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    });
  }
};
